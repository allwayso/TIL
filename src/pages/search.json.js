import { notes } from '../lib/notes';

export function GET() {
  return Response.json(notes.map(({ href, name, title, body, label, tags }) => ({
    href, name, title, body, label, tags
  })));
}
