export const WHATSAPP_NUMBER = "994519597721";
export const WHATSAPP_MESSAGE =
  "Salam, dərs cədvəlləri haqqında məlumat almaq istəyirəm.";
export const WHATSAPP_ICON_SRC = "/assets/img/whsatsapp.jpg";

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;
