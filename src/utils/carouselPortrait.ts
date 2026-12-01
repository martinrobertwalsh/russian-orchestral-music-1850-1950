const thumbnails:Record<string,string>={"assets/zolotarev.webp":"assets/carousel/ea57accb9c29.webp"};
export function carouselPortrait(src:string){const relative=src.startsWith(import.meta.env.BASE_URL)?src.slice(import.meta.env.BASE_URL.length).split("?")[0]:"";return thumbnails[relative]?import.meta.env.BASE_URL+thumbnails[relative]:src;}
