// Pure graph projection: the snapshot remains authoritative for status and eligibility.
export type GraphTask = { id: string; project: string; epic: string; dependsOn: string[] };
export function dependencyGraph<T extends GraphTask>(tasks: T[], focus: string, depth: number, project = "all", epic = "all") {
  const byId = new Map(tasks.map((task) => [task.id, task]));
  const links = tasks.flatMap((task) => task.dependsOn.map((from) => ({ from, to: task.id })));
  const included = new Set(byId.has(focus) ? [focus] : []);
  let frontier = [...included];
  for (let step = 0; step < depth; step++) {
    const next = new Set<string>();
    for (const link of links) {
      const neighbor = frontier.includes(link.from) ? link.to : frontier.includes(link.to) ? link.from : null;
      const task = neighbor ? byId.get(neighbor) : undefined;
      if (task && !included.has(task.id) && (project === "all" || task.project === project) && (epic === "all" || task.epic === epic)) next.add(task.id);
    }
    frontier = [...next];
    frontier.forEach((id) => included.add(id));
  }
  const nodes = tasks.filter((task) => included.has(task.id)).sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }));
  const edges = links.filter((link) => included.has(link.from) && included.has(link.to));
  const ranks = new Map<string, number>();
  const visiting = new Set<string>();
  let cycle = false;
  function rank(id: string): number {
    if (visiting.has(id)) { cycle = true; return 0; }
    if (ranks.has(id)) return ranks.get(id)!;
    visiting.add(id);
    const value = Math.max(0, ...edges.filter((edge) => edge.to === id).map((edge) => rank(edge.from) + 1));
    visiting.delete(id);
    ranks.set(id, value);
    return value;
  }
  nodes.forEach((task) => rank(task.id));
  const rows = new Map<number, number>();
  const positions = new Map(nodes.map((task) => {
    const column = ranks.get(task.id)!;
    const row = rows.get(column) ?? 0;
    rows.set(column, row + 1);
    return [task.id, { x: 24 + column * 300, y: 24 + row * 130 }];
  }));
  const missing = links.filter((edge) => included.has(edge.to) && !byId.has(edge.from)).map((edge) => edge.from);
  const omitted = links.filter((edge) => included.has(edge.from) !== included.has(edge.to)).length;
  return { nodes, edges, positions, cycle, missing, omitted,
    width: Math.max(600, 300 * rows.size + 24), height: Math.max(240, 130 * Math.max(0, ...rows.values()) + 24) };
}
