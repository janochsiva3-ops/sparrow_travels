import { siteUrl } from '@/lib/siteUrl';
import { LANGUAGES, localizePath } from './languages';

const PAGES = {
  '/': {
    en: ["Sparrow Travels – Sri Lanka's Trusted Travel Partner", 'Sparrow Travels offers premium Sri Lanka tours, comfortable vehicles, private vans, and personalized travel experiences across Sri Lanka.'],
    ta: ['ஸ்பாரோ டிராவல்ஸ் – இலங்கையின் நம்பகமான பயணத் துணை', 'இலங்கை முழுவதும் வசதியான வேன், கார் சேவை, விமான நிலைய ஏற்றல் இறக்கல், தனிப்பட்ட சுற்றுலாக்கள். கிளிநொச்சியிலிருந்து 24/7.'],
    si: ['ස්පැරෝ ට්‍රැවල්ස් – ශ්‍රී ලංකාවේ විශ්වාසවන්ත සංචාරක සහකරු', 'ශ්‍රී ලංකාව පුරා සුවපහසු වෑන් සහ කාර් සේවා, ගුවන්තොටුපළ ප්‍රවාහනය සහ පෞද්ගලික සංචාර. කිලිනොච්චියේ සිට 24/7.'],
  },
  '/about': {
    en: ['About Us – Sparrow Travels Sri Lanka', "Learn about Sparrow Travels — Sri Lanka's trusted travel partner with 2+ years of experience, professional drivers, and exceptional customer service."],
    ta: ['எங்களைப் பற்றி – ஸ்பாரோ டிராவல்ஸ்', '2+ ஆண்டு அனுபவமும் தொழில்முறை ஓட்டுநர்களும் கொண்ட ஸ்பாரோ டிராவல்ஸ் பற்றி அறியுங்கள்.'],
    si: ['අප ගැන – ස්පැරෝ ට්‍රැවල්ස්', 'වසර 2+ක පළපුරුද්දක් සහ වෘත්තීය රියදුරන් සිටින ස්පැරෝ ට්‍රැවල්ස් ගැන දැනගන්න.'],
  },
  '/booking': {
    en: ['Book a Trip – Northern Province Transport | Sparrow Travels Sri Lanka', 'Book comfortable van & car transport from Northern Province Sri Lanka (Kilinochchi, Jaffna, Vavuniya, Mullaitivu, Mannar) to BIA Airport & island-wide. Instant WhatsApp confirmation.'],
    ta: ['பயணம் பதிவு – வட மாகாண வேன் சேவை | ஸ்பாரோ டிராவல்ஸ்', 'கிளிநொச்சி, யாழ்ப்பாணம், வவுனியா, முல்லைத்தீவு, மன்னாரிலிருந்து விமான நிலையம் மற்றும் தீவு முழுவதும் வேன், கார் பதிவு செய்யுங்கள்.'],
    si: ['ගමනක් වෙන්කරන්න – උතුරු පළාත් වෑන් සේවා | ස්පැරෝ ට්‍රැවල්ස්', 'කිලිනොච්චිය, යාපනය, වවුනියාව, මුලතිව් සහ මන්නාරමේ සිට ගුවන්තොටුපළට සහ දිවයින පුරා වෑන් සහ කාර් වෙන්කරන්න.'],
  },
  '/contact': {
    en: ['Contact Us – Sparrow Travels Sri Lanka', 'Contact Sparrow Travels via WhatsApp, phone, email, or Facebook. We are available 24/7 to help plan your perfect Sri Lanka trip.'],
    ta: ['தொடர்பு கொள்ள – ஸ்பாரோ டிராவல்ஸ்', 'வாட்ஸ்அப், தொலைபேசி, மின்னஞ்சல் அல்லது பேஸ்புக் வழியாக ஸ்பாரோ டிராவல்ஸைத் தொடர்பு கொள்ளுங்கள். 24/7 கிடைக்கிறோம்.'],
    si: ['සම්බන්ධ වන්න – ස්පැරෝ ට්‍රැවල්ස්', 'WhatsApp, දුරකථන, විද්‍යුත් තැපෑල හෝ Facebook හරහා ස්පැරෝ ට්‍රැවල්ස් අමතන්න. 24/7 සේවය.'],
  },
  '/tours': {
    en: ['Tours & Destinations – Sparrow Travels Sri Lanka', 'Discover Sri Lanka’s most beautiful destinations with Sparrow Travels. Explore Sigiriya, Kandy, Ella, Galle, Yala, Jaffna and more.'],
    ta: ['சுற்றுலாக்களும் இடங்களும் – ஸ்பாரோ டிராவல்ஸ்', 'சிகிரியா, கண்டி, எல்ல, காலி, யால, யாழ்ப்பாணம் உள்ளிட்ட இலங்கையின் அழகிய இடங்களை ஸ்பாரோ டிராவல்ஸுடன் காணுங்கள்.'],
    si: ['සංචාර සහ ගමනාන්ත – ස්පැරෝ ට්‍රැවල්ස්', 'සීගිරිය, මහනුවර, ඇල්ල, ගාල්ල, යාල, යාපනය ඇතුළු ශ්‍රී ලංකාවේ සුන්දර ස්ථාන ස්පැරෝ ට්‍රැවල්ස් සමඟ නරඹන්න.'],
  },
  '/vehicles': {
    en: ['Our Vehicles – Sparrow Travels Sri Lanka', "Explore Sparrow Travels' fleet of comfortable, air-conditioned vehicles in Sri Lanka: Toyota KDH Van, Budget Car (Wagon R), and Mini Bus."],
    ta: ['எங்கள் வாகனங்கள் – ஸ்பாரோ டிராவல்ஸ்', 'வசதியான ஏசி வாகனங்கள்: டொயோட்டா KDH வேன், வேகன் ஆர் கார், மினி பஸ்.'],
    si: ['අපේ වාහන – ස්පැරෝ ට්‍රැවල්ස්', 'සුවපහසු වායුසමනය කළ වාහන: ටොයෝටා KDH වෑන්, වැගන් ආර් කාර් සහ මිනි බස්.'],
  },
  '/airport-transfers': {
    en: ['Airport Transfers to Jaffna, Kilinochchi & the North | Sparrow Travels', 'Private van and car between Katunayake Airport (BIA) and Jaffna, Kilinochchi, Vavuniya, Mullaitivu, Mannar and towns across Sri Lanka. Available 24/7.'],
    ta: ['விமான நிலைய வேன் சேவை: யாழ்ப்பாணம், கிளிநொச்சி, வவுனியா | ஸ்பாரோ டிராவல்ஸ்', 'கட்டுநாயக்க விமான நிலையத்திற்கும் யாழ்ப்பாணம், கிளிநொச்சி, வவுனியா, முல்லைத்தீவு, மன்னாருக்கும் இடையே தனிப்பட்ட வேன், கார் சேவை. 24/7.'],
    si: ['ගුවන්තොටුපළ වෑන් සේවා: යාපනය, කිලිනොච්චිය, වවුනියාව | ස්පැරෝ ට්‍රැවල්ස්', 'කටුනායක ගුවන්තොටුපළ සහ යාපනය, කිලිනොච්චිය, වවුනියාව, මුලතිව්, මන්නාරම අතර පෞද්ගලික වෑන් සහ කාර් සේවා. 24/7.'],
  },
  '/gallery': {
    en: ['Photo Gallery – Sparrow Travels Sri Lanka', 'Photos from trips with Sparrow Travels across Sri Lanka.'],
    ta: ['படத் தொகுப்பு – ஸ்பாரோ டிராவல்ஸ்', 'ஸ்பாரோ டிராவல்ஸுடன் இலங்கை முழுவதும் சென்ற பயணங்களின் படங்கள்.'],
    si: ['ඡායාරූප එකතුව – ස්පැරෝ ට්‍රැවල්ස්', 'ස්පැරෝ ට්‍රැවල්ස් සමඟ ශ්‍රී ලංකාව පුරා ගිය ගමන්වල ඡායාරූප.'],
  },
  '/privacy': {
    en: ['Privacy & Terms – Sparrow Travels Sri Lanka', 'How the Sparrow Travels website uses your details, and the services it relies on.'],
    ta: ['தனியுரிமையும் விதிமுறைகளும் – ஸ்பாரோ டிராவல்ஸ்', 'ஸ்பாரோ டிராவல்ஸ் இணையதளம் உங்கள் விவரங்களை எப்படிப் பயன்படுத்துகிறது.'],
    si: ['පෞද්ගලිකත්වය සහ නියම – ස්පැරෝ ට්‍රැවල්ස්', 'ස්පැරෝ ට්‍රැවල්ස් වෙබ් අඩවිය ඔබේ විස්තර භාවිත කරන ආකාරය.'],
  },
};

export const PAGE_PATHS = Object.keys(PAGES);

/** Full address of a page in every language, for search engines. */
export function languageAlternates(path) {
  const addresses = LANGUAGES.map(({ code }) => [code, new URL(localizePath(path, code), siteUrl).href]);
  return { ...Object.fromEntries(addresses), 'x-default': new URL(path, siteUrl).href };
}

export function pageMetadata(path, lang = 'en') {
  const [title, description] = PAGES[path][lang] || PAGES[path].en;
  const languages = languageAlternates(path);
  return { title, description, alternates: { canonical: languages[lang] || languages.en, languages } };
}
