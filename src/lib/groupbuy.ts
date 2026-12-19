import {
  BOOK_GROUPBUY_URL,
  CLASSIC_WORLD_GROUPBUY_URL,
  KIDSREAD_GROUPBUY_URL,
  PLANTOYS_GROUPBUY_URL,
} from "@/data/groupbuy";

export function getGroupbuyUrl(pathname: string): string {
  switch (true) {
    case pathname === "/kidsread" || pathname.startsWith("/kidsread/"):
      return KIDSREAD_GROUPBUY_URL;
    case pathname === "/plantoys" || pathname.startsWith("/plantoys/"):
      return PLANTOYS_GROUPBUY_URL;
    case pathname === "/toys" || pathname.startsWith("/toys/"):
      return CLASSIC_WORLD_GROUPBUY_URL;
    case pathname === "/":
    default:
      return BOOK_GROUPBUY_URL;
  }
}

export function getToyGroupbuyUrl(productId: string): string {
  const url = new URL(CLASSIC_WORLD_GROUPBUY_URL);
  url.hash = `#:~:text=${encodeURIComponent(productId)}`;
  return url.toString();
}

export function getKidsReadGroupbuyUrl(itemId?: string): string {
  if (!itemId) return KIDSREAD_GROUPBUY_URL;
  return `${KIDSREAD_GROUPBUY_URL}#item-${itemId}`;
}
