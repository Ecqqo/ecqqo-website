export const contacts = ["omar", "legal", "sarah", "karim", "office"];
export const messageTimes = ["9:12", "9:10", "9:08", "9:03", "8:56"];

export function Photo({ id }: { id: string }) {
  return <img className="contact-photo" src={`/avatars/${id}.webp`} alt="" loading="lazy" />;
}
