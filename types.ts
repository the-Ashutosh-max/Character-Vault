export interface Character {
  id: string;
  name: string;
  portrait: string; // Will store base64 data URL for the main image
  notes: string; // Will store rich text content (HTML)
}
