// Imported before any schema. Zod tries new Function by default, and the content policy of the page forbids it.
import { z } from "zod";

z.config({ jitless: true });
