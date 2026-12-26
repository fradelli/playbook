// Builds the ZIP of a brand kit from brands/<id>/, so the repository keeps each file once. The entries are stored
// without compression, because PNG files are already compressed, and carry a fixed date: same files, same bytes.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { crc32 } from "node:zlib";
import { brandFiles } from "./project-profiles.mjs";

const FIXED_DATE = 0x21; // 1980-01-01, the first date of the format.
const UTF8_NAMES = 0x800;

export function zip(entries) {
  const parts = [];
  const directory = [];
  let offset = 0;
  for (const { name, bytes } of entries) {
    const path = Buffer.from(name);
    const common = Buffer.alloc(26);
    common.writeUInt16LE(20, 0); // Version needed.
    common.writeUInt16LE(UTF8_NAMES, 2);
    common.writeUInt16LE(FIXED_DATE, 8);
    common.writeUInt32LE(crc32(bytes), 10);
    common.writeUInt32LE(bytes.length, 14);
    common.writeUInt32LE(bytes.length, 18);
    common.writeUInt16LE(path.length, 22);
    parts.push(Buffer.from("PK\x03\x04", "latin1"), common, path, bytes);
    const position = Buffer.alloc(14);
    position.writeUInt32LE(offset, 10);
    directory.push(Buffer.from("PK\x01\x02\x14\x00", "latin1"), common, position, path);
    offset += 30 + path.length + bytes.length;
  }
  const index = Buffer.concat(directory);
  const end = Buffer.alloc(22);
  end.write("PK\x05\x06", "latin1");
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(index.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, index, end]);
}

// null when the brand does not exist.
export function brandArchive(root, id) {
  const paths = brandFiles(root, id);
  if (!paths.length) return null;
  return zip(paths.map((path) => ({ name: `${id}-brand-kit/${path}`, bytes: readFileSync(join(root, "brands", id, path)) })));
}
