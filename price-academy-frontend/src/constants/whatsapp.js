import whatsappIcon from "../image/whatsapp.png";

export const WHATSAPP_NUMBER = "994519597721";
export const WHATSAPP_MESSAGE =
  "Salam, dərs cədvəlləri haqqında məlumat almaq istəyirəm.";
export const WHATSAPP_ICON_SRC = whatsappIcon;

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;
