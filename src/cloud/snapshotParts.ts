// Keep every Firestore document far below 1 MiB and each atomic write below 10 MiB.
export const PART_CODE_UNITS = 180_000;
export const MAX_PARTS = 12;
export const MAX_SNAPSHOT_BYTES = 6_000_000;
export function splitSnapshot(payload: string): string[] {
  if (!payload || new TextEncoder().encode(payload).length > MAX_SNAPSHOT_BYTES) throw new Error('Respaldo demasiado grande; conserva tu archivo JSON.');
  const parts: string[] = [];
  for (let start=0;start<payload.length;) {
    let end=Math.min(start+PART_CODE_UNITS,payload.length);
    if(end<payload.length && /[\uD800-\uDBFF]/.test(payload[end-1])) end--;
    parts.push(payload.slice(start,end));start=end;
  }
  if(parts.length>MAX_PARTS) throw new Error('Respaldo demasiado grande; conserva tu archivo JSON.');
  return parts;
}
export async function snapshotDigest(payload:string):Promise<string> {
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
}
export function joinSnapshot(parts:readonly string[],expectedCount:number):string {
  if(!Number.isInteger(expectedCount)||expectedCount<1||expectedCount>MAX_PARTS||parts.length!==expectedCount||parts.some(p=>typeof p!=='string'||!p||p.length>PART_CODE_UNITS))throw new Error('Respaldo incompleto o incompatible.');
  const payload=parts.join('');
  if(new TextEncoder().encode(payload).length>MAX_SNAPSHOT_BYTES)throw new Error('Respaldo demasiado grande.');
  return payload;
}
