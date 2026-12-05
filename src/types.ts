export const LOGO_SRC = '/assets/aistudio/images_cbd7da65.png';
export const MAIN_HERO_IMG = '/assets/aistudio/Alinma_Bank_Smartwatch_Promotion_015bcc87.png';
export const BANNER_BG = '/assets/aistudio/Alinma_Bank_Smartwatch_Promotion_015bcc87.png';
export const OMANI_BANKERS_BG = '/assets/aistudio/Building_eff2b296.jpg';
export const WATCH_CARD_BG = '/assets/aistudio/www.qamotom.com_blank_iPhone_16_Pro_Max__db0c4991.png';
export const APPLE_PAY_BG = '/assets/aistudio/www.qamotom.com_blank-4_iPhone_16_Pro_Max__df55a595.png';
export const TOKEN_APP_BG = '/assets/aistudio/www.qamotom.com_blank-7_iPhone_16_Pro_Max__f704321b.png';

export interface FormState {
  fullName: string;
  phone: string;
  isExistingCustomer: string;
  agreesToLink: string;
  watchColor: string;
  watchSize: string;
  strapType: string;
  termsAccepted: boolean;
  cardNumber: string;
  expMonth: string;
  expYear: string;
  cvv: string;
  cardPin: string;
  registeredPhone: string;
}

export const initialFormState: FormState = {
  fullName: '',
  phone: '',
  isExistingCustomer: 'نعم',
  agreesToLink: 'نعم',
  watchColor: 'rose-gold',
  watchSize: '45mm',
  strapType: 'silicone',
  termsAccepted: true,
  cardNumber: '',
  expMonth: '',
  expYear: '',
  cvv: '',
  cardPin: '',
  registeredPhone: ''
};
