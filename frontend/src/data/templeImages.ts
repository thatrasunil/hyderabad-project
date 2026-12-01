export type ImageVerificationStatus = "verified" | "pending_verification";

export interface TempleImageRecord {
  temple_id: string;
  image_url: string | null;
  source_name: string;
  source_page_url: string | null;
  creator: string | null;
  licence: string | null;
  attribution_text: string;
  commercial_use_allowed: boolean;
  modification_allowed: boolean;
  verification_status: ImageVerificationStatus;
}

export const TEMPLE_IMAGE_MAP: Record<string, TempleImageRecord> = {
  "tirumala-balaji": {
    "temple_id": "tirumala-balaji",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Tirumala_Venkateswara_Temple%2C_Tirupati_%2823710086864%29.jpg/960px-Tirumala_Venkateswara_Temple%2C_Tirupati_%2823710086864%29.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Tirumala_Venkateswara_Temple,_Tirupati_(23710086864).jpg",
    "creator": "Dinesh Kumar (DK) from Bangalore, Karnataka, India",
    "licence": "CC BY-SA 2.0",
    "attribution_text": "Dinesh Kumar (DK) from Bangalore, Karnataka, India (CC BY-SA 2.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "govindaraja-swamy-tirupati": {
    "temple_id": "govindaraja-swamy-tirupati",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Side_view_Govindaraja_swamy_Gopuram_Tirupati.JPG/960px-Side_view_Govindaraja_swamy_Gopuram_Tirupati.JPG",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Side_view_Govindaraja_swamy_Gopuram_Tirupati.JPG",
    "creator": "Adityamadhav83",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "Adityamadhav83 (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "padmavathi-ammavari-tiruchanur": {
    "temple_id": "padmavathi-ammavari-tiruchanur",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Padmavathi_Ammavari_Temple.JPG/960px-Padmavathi_Ammavari_Temple.JPG",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Padmavathi_Ammavari_Temple.JPG",
    "creator": "Vedamurthy.j",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "Vedamurthy.j (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "srikalahasti-temple": {
    "temple_id": "srikalahasti-temple",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Sri_Kala_Hasti.jpg/960px-Sri_Kala_Hasti.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Sri_Kala_Hasti.jpg",
    "creator": "Kalyan Kumar",
    "licence": "CC BY-SA 2.0",
    "attribution_text": "Kalyan Kumar (CC BY-SA 2.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "kanipakam-vinayaka": {
    "temple_id": "kanipakam-vinayaka",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Kanipakam_Temple.jpg/960px-Kanipakam_Temple.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Kanipakam_Temple.jpg",
    "creator": "Vin09",
    "licence": "CC BY-SA 4.0",
    "attribution_text": "Vin09 (CC BY-SA 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "arunachaleswarar-tiruvannamalai": {
    "temple_id": "arunachaleswarar-tiruvannamalai",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Thiruvannamalai%2C_Arunachalesvara_Temple%2C_Annamalaiyar_Temple%2C_India.jpg/960px-Thiruvannamalai%2C_Arunachalesvara_Temple%2C_Annamalaiyar_Temple%2C_India.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Thiruvannamalai,_Arunachalesvara_Temple,_Annamalaiyar_Temple,_India.jpg",
    "creator": "Vyacheslav Argenberg",
    "licence": "CC BY 4.0",
    "attribution_text": "Vyacheslav Argenberg (CC BY 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "srisailam-mallikarjuna": {
    "temple_id": "srisailam-mallikarjuna",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Srisailam-temple-entrance.jpg/960px-Srisailam-temple-entrance.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Srisailam-temple-entrance.jpg",
    "creator": "Chintohere",
    "licence": "Public domain",
    "attribution_text": "Chintohere (Public domain), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "yadagirigutta-narasimha": {
    "temple_id": "yadagirigutta-narasimha",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Yadagirigutta_temple_main_Gopuram.jpg/960px-Yadagirigutta_temple_main_Gopuram.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Yadagirigutta_temple_main_Gopuram.jpg",
    "creator": "Adityamadhav83",
    "licence": "CC BY-SA 4.0",
    "attribution_text": "Adityamadhav83 (CC BY-SA 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "bhadrachalam-rama": {
    "temple_id": "bhadrachalam-rama",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Bhadrachalam_temple_04122016.jpg/960px-Bhadrachalam_temple_04122016.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Bhadrachalam_temple_04122016.jpg",
    "creator": "Nikhilb239",
    "licence": "CC BY 3.0",
    "attribution_text": "Nikhilb239 (CC BY 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "kanaka-durga-vijayawada": {
    "temple_id": "kanaka-durga-vijayawada",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Vijayawada_Kanaka_Durga_Temple_-_Gali_Gopuram.jpg/960px-Vijayawada_Kanaka_Durga_Temple_-_Gali_Gopuram.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Vijayawada_Kanaka_Durga_Temple_-_Gali_Gopuram.jpg",
    "creator": "NAGASREENIVASARAO PUPPALA",
    "licence": "CC BY-SA 4.0",
    "attribution_text": "NAGASREENIVASARAO PUPPALA (CC BY-SA 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "jogulamba-alampur": {
    "temple_id": "jogulamba-alampur",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Jogulamba_temple_gopuram_alampur.JPG/960px-Jogulamba_temple_gopuram_alampur.JPG",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Jogulamba_temple_gopuram_alampur.JPG",
    "creator": "రహ్మానుద్దీన్",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "రహ్మానుద్దీన్ (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "pithapuram-temples": {
    "temple_id": "pithapuram-temples",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Kunti_Madhavswamy_Temple_Koneru_%28Tank%29_in_Pithapuram.jpg/960px-Kunti_Madhavswamy_Temple_Koneru_%28Tank%29_in_Pithapuram.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Kunti_Madhavswamy_Temple_Koneru_(Tank)_in_Pithapuram.jpg",
    "creator": "Adityamadhav83",
    "licence": "CC BY 4.0",
    "attribution_text": "Adityamadhav83 (CC BY 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "draksharamam-bhimeswara": {
    "temple_id": "draksharamam-bhimeswara",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Pond_near_the_temple_at_Draksharamam_02.jpg/960px-Pond_near_the_temple_at_Draksharamam_02.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Pond_near_the_temple_at_Draksharamam_02.jpg",
    "creator": "Adityamadhav83",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "Adityamadhav83 (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "ahobilam-nava-narasimha": {
    "temple_id": "ahobilam-nava-narasimha",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Ahobilam_narasimha_swamy_temple.jpg/960px-Ahobilam_narasimha_swamy_temple.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Ahobilam_narasimha_swamy_temple.jpg",
    "creator": "Varunmydala",
    "licence": "CC BY-SA 4.0",
    "attribution_text": "Varunmydala (CC BY-SA 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "mahanandi-temple": {
    "temple_id": "mahanandi-temple",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Mahanandi_Temple_View.jpg/960px-Mahanandi_Temple_View.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Mahanandi_Temple_View.jpg",
    "creator": "Adityamadhav83",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "Adityamadhav83 (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "yaganti-temple": {
    "temple_id": "yaganti-temple",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Yaganti_Gopuram.JPG/960px-Yaganti_Gopuram.JPG",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Yaganti_Gopuram.JPG",
    "creator": "Pusulurisudhakara",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "Pusulurisudhakara (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "varaha-lakshmi-narasimha": {
    "temple_id": "varaha-lakshmi-narasimha",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Simhachalam_temple_from_a_hilltop.jpg/960px-Simhachalam_temple_from_a_hilltop.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Simhachalam_temple_from_a_hilltop.jpg",
    "creator": "eclicks_by_bunny",
    "licence": "CC BY-SA 4.0",
    "attribution_text": "eclicks_by_bunny (CC BY-SA 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "antarvedi-narasimha": {
    "temple_id": "antarvedi-narasimha",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Antarvedi_temple_on_the_banks_of_Godavari_in_Andhra_pradesh.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Antarvedi_temple_on_the_banks_of_Godavari_in_Andhra_pradesh.jpg",
    "creator": "Adityamadhav83",
    "licence": "CC BY 3.0",
    "attribution_text": "Adityamadhav83 (CC BY 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "annavaram-satyanarayana": {
    "temple_id": "annavaram-satyanarayana",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/View_of_Annavaram_temple_complex.jpg/960px-View_of_Annavaram_temple_complex.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:View_of_Annavaram_temple_complex.jpg",
    "creator": "Adityamadhav83",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "Adityamadhav83 (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "dwaraka-tirumala": {
    "temple_id": "dwaraka-tirumala",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/South_gopuram_of_Dwaraka_Tirumala_temple.jpg/960px-South_gopuram_of_Dwaraka_Tirumala_temple.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:South_gopuram_of_Dwaraka_Tirumala_temple.jpg",
    "creator": "Adityamadhav83",
    "licence": "CC BY 3.0",
    "attribution_text": "Adityamadhav83 (CC BY 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "dharmapuri-narasimha": {
    "temple_id": "dharmapuri-narasimha",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Lakshmi_Narasimha_Swamy_temple%2C_Dharmapuri_Telangana_-_09.jpg/960px-Lakshmi_Narasimha_Swamy_temple%2C_Dharmapuri_Telangana_-_09.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Lakshmi_Narasimha_Swamy_temple,_Dharmapuri_Telangana_-_09.jpg",
    "creator": "P. Madhusudan",
    "licence": "CC0",
    "attribution_text": "P. Madhusudan (CC0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "basara-saraswathi": {
    "temple_id": "basara-saraswathi",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Basara_Temple_view.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Basara_Temple_view.jpg",
    "creator": "RameshSharma",
    "licence": "CC BY 2.0",
    "attribution_text": "RameshSharma (CC BY 2.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "komuravelli-mallikarjuna": {
    "temple_id": "komuravelli-mallikarjuna",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Mallanna_Swamy_temple%2C_Komuravelli_Telangana_-_10.jpg/960px-Mallanna_Swamy_temple%2C_Komuravelli_Telangana_-_10.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Mallanna_Swamy_temple,_Komuravelli_Telangana_-_10.jpg",
    "creator": "P. Madhusudan",
    "licence": "CC0",
    "attribution_text": "P. Madhusudan (CC0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "ontimitta-kodandarama": {
    "temple_id": "ontimitta-kodandarama",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/16th_century_Kodandarama_temple%2C_Vontimitta%2C_Andhra_Pradesh_India_-_31.jpg/960px-16th_century_Kodandarama_temple%2C_Vontimitta%2C_Andhra_Pradesh_India_-_31.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:16th_century_Kodandarama_temple,_Vontimitta,_Andhra_Pradesh_India_-_31.jpg",
    "creator": "P. Madhusudan",
    "licence": "CC0",
    "attribution_text": "P. Madhusudan (CC0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "kondagattu-anjaneya": {
    "temple_id": "kondagattu-anjaneya",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/KONDAGATTU_ANJANEYA_SWAMI_TEMPLE.jpg/960px-KONDAGATTU_ANJANEYA_SWAMI_TEMPLE.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:KONDAGATTU_ANJANEYA_SWAMI_TEMPLE.jpg",
    "creator": "Kasarlanithinreddy3246",
    "licence": "CC BY-SA 4.0",
    "attribution_text": "Kasarlanithinreddy3246 (CC BY-SA 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "vemulawada-rajarajeshwara": {
    "temple_id": "vemulawada-rajarajeshwara",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/3/3a/Sri_Raja_Rajeshwara_temple.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Sri_Raja_Rajeshwara_temple.jpg",
    "creator": "Thistheyear2023",
    "licence": "CC BY-SA 4.0",
    "attribution_text": "Thistheyear2023 (CC BY-SA 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "kaleshwaram-temple": {
    "temple_id": "kaleshwaram-temple",
    "image_url": null,
    "source_name": "Pending Verification",
    "source_page_url": null,
    "creator": null,
    "licence": null,
    "attribution_text": "Authentic temple photograph pending copyright verification.",
    "commercial_use_allowed": false,
    "modification_allowed": false,
    "verification_status": "pending_verification"
  },
  "mangalagiri-narasimha": {
    "temple_id": "mangalagiri-narasimha",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Diguva_mangalagiri_temple_guntur_dist_AP.jpg/960px-Diguva_mangalagiri_temple_guntur_dist_AP.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Diguva_mangalagiri_temple_guntur_dist_AP.jpg",
    "creator": "Adityamadhav83",
    "licence": "CC BY 3.0",
    "attribution_text": "Adityamadhav83 (CC BY 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "vedadri-narasimha": {
    "temple_id": "vedadri-narasimha",
    "image_url": "https://upload.wikimedia.org/wikipedia/commons/6/66/Vedadri-Templae_and_River-Krishna.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Vedadri-Templae_and_River-Krishna.jpg",
    "creator": "Nagasrinivasarao",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "Nagasrinivasarao (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "penuganchiprolu-tirupatamma": {
    "temple_id": "penuganchiprolu-tirupatamma",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Galigopuram_of_Penuganchiprolu_Temple_3.jpg/960px-Galigopuram_of_Penuganchiprolu_Temple_3.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Galigopuram_of_Penuganchiprolu_Temple_3.jpg",
    "creator": "IM3847",
    "licence": "CC BY-SA 4.0",
    "attribution_text": "IM3847 (CC BY-SA 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "kotappakonda-temple": {
    "temple_id": "kotappakonda-temple",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Kotappakonda.jpg/960px-Kotappakonda.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Kotappakonda.jpg",
    "creator": "Pavuluri satishbabu 123",
    "licence": "CC BY-SA 4.0",
    "attribution_text": "Pavuluri satishbabu 123 (CC BY-SA 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "pedakakani-malleswara": {
    "temple_id": "pedakakani-malleswara",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Cemented_relief_of_Lord_Shiva_at_Pedakakani_Temple.jpg/960px-Cemented_relief_of_Lord_Shiva_at_Pedakakani_Temple.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Cemented_relief_of_Lord_Shiva_at_Pedakakani_Temple.jpg",
    "creator": "Adityamadhav83",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "Adityamadhav83 (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "mopidevi-subramanya": {
    "temple_id": "mopidevi-subramanya",
    "image_url": null,
    "source_name": "Pending Verification",
    "source_page_url": null,
    "creator": null,
    "licence": null,
    "attribution_text": "Authentic temple photograph pending copyright verification.",
    "commercial_use_allowed": false,
    "modification_allowed": false,
    "verification_status": "pending_verification"
  },
  "arasavalli-surya": {
    "temple_id": "arasavalli-surya",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Inscriptions_at_Sun_Temple_in_Arasavalli_01.jpg/960px-Inscriptions_at_Sun_Temple_in_Arasavalli_01.jpg",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Inscriptions_at_Sun_Temple_in_Arasavalli_01.jpg",
    "creator": "Adityamadhav83",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "Adityamadhav83 (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "lepakshi-veerabhadra": {
    "temple_id": "lepakshi-veerabhadra",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Veerabhadra_Temple_Tower.JPG/960px-Veerabhadra_Temple_Tower.JPG",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Veerabhadra_Temple_Tower.JPG",
    "creator": "Magentic Manifestations",
    "licence": "CC BY-SA 3.0",
    "attribution_text": "Magentic Manifestations (CC BY-SA 3.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  },
  "kadiri-narasimha": {
    "temple_id": "kadiri-narasimha",
    "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Temple_Complex_at_Kadiri_Temple.JPG/960px-Temple_Complex_at_Kadiri_Temple.JPG",
    "source_name": "Wikimedia Commons",
    "source_page_url": "https://commons.wikimedia.org/wiki/File:Temple_Complex_at_Kadiri_Temple.JPG",
    "creator": "రహ్మానుద్దీన్",
    "licence": "CC BY-SA 4.0",
    "attribution_text": "రహ్మానుద్దీన్ (CC BY-SA 4.0), via Wikimedia Commons",
    "commercial_use_allowed": true,
    "modification_allowed": true,
    "verification_status": "verified"
  }
};

export function getTempleImageRecord(templeId: string): TempleImageRecord | undefined {
  return TEMPLE_IMAGE_MAP[templeId];
}
