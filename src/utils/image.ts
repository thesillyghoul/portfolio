import config from "@/config";

export const source = (title: string): string =>
  `${config.supabase.url}/storage/v1/object/public/media/images/${title}.webp`;

export const preload = (title: string): Promise<void> =>
  new Promise((resolve) => {
    const img = new Image();
    img.src = source(title);
    img.onload = () => resolve();
    img.onerror = () => resolve();
  });
