export type Service = {
  id: string;
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  items: string[];
  href: string;
};

export const services: Service[] = [
  {
    id: "ceza-hukuku",
    slug: "ceza-hukuku",
    title: "Ceza Hukuku",
    href: "/hizmetler/ceza-hukuku",
    description:
      "Soruşturma ve kovuşturma süreçlerinde güçlü savunma. Ağır ceza davalarında tutukluluk kaldırma ve uzlaşma süreçleri.",
    fullDescription:
      "Ceza hukuku, bireylerin en temel haklarının söz konusu olduğu bir hukuk dalıdır. ÇOLAK & KURU Avukatlık Ortaklığı olarak, müvekkillerimizin haklarını en üst düzeyde korumak için soruşturmanın ilk aşamasından nihai karara kadar yanlarında yer alıyoruz. Deneyimli avukat kadromuz; ağır ceza davalarından ekonomik suçlara, bilişim suçlarından örgütlü suç davalarına kadar geniş bir yelpazede savunmanlık hizmeti sunmaktadır. Her dava stratejisi, dosyanın özgün koşulları dikkate alınarak titizlikle hazırlanmaktadır.",
    items: [
      "Soruşturma ve kovuşturma süreçlerinde savunmanlık",
      "Ağır ceza davalarında temsil (cinayet, uyuşturucu, dolandırıcılık vb.)",
      "Tutukluluk ve adli kontrol kararlarına itiraz",
      "Şikâyet dilekçeleri ve suç duyurusu hazırlanması",
      "Uzlaşma süreçleri ve alternatif uyuşmazlık çözümü",
      "İstinaf ve temyiz aşamalarında hukuki temsil",
    ],
  },
  {
    id: "ticaret-hukuku",
    slug: "ticaret-hukuku",
    title: "Ticaret & Şirketler Hukuku",
    href: "/hizmetler/ticaret-hukuku",
    description:
      "Şirket kuruluşu, ticari sözleşmeler, ortaklık anlaşmazlıkları ve M&A işlemlerinde kapsamlı hukuki destek.",
    fullDescription:
      "Ticaret hukuku, işletmelerin kuruluşundan tasfiyesine kadar her aşamada titiz bir hukuki yönetim gerektirmektedir. Büromuz; şirket kuruluşu ve yapılandırması, ticari sözleşmeler, pay devri, birleşme ve devralmalar ile ticari uyuşmazlıklar konularında kapsamlı danışmanlık sunmaktadır. Müvekkillerimizin ticari risklerini minimize ederken büyüme hedeflerini hukuki güvence altına alıyoruz.",
    items: [
      "Şirket kuruluşu, yapılandırma ve yeniden yapılanma",
      "Ticari sözleşmelerin hazırlanması, incelenmesi ve müzakeresi",
      "Ortaklık anlaşmazlıkları ve pay devri işlemleri",
      "Birleşme ve devralmalar (M&A) hukuki due diligence",
      "Ticari uyuşmazlıklar ve dava takibi",
      "Bayilik, franchise ve distribütörlük sözleşmeleri",
    ],
  },
  {
    id: "is-hukuku",
    slug: "is-hukuku",
    title: "İş ve İşçi Hukuku",
    href: "/hizmetler/is-hukuku",
    description:
      "İş sözleşmeleri, işe iade davaları, kıdem/ihbar tazminatı ve iş güvencesi konularında uzman danışmanlık.",
    fullDescription:
      "İş hukuku; işçi ve işveren arasındaki hukuki ilişkiyi, iş sözleşmelerini, fesih süreçlerini ve uyuşmazlık çözümünü kapsamaktadır. Büromuz, hem işverenler hem de çalışanlar için iş hukukunun tüm alanlarında uzman danışmanlık sunmaktadır. İşe iade davalarından toplu sözleşme süreçlerine, iş kazası tazminatlarından işyeri politikalarına kadar geniş bir hizmet yelpazesi sunuyoruz.",
    items: [
      "İş sözleşmelerinin hazırlanması, incelenmesi ve müzakeresi",
      "İşe iade davaları ve feshin geçersizliği talepleri",
      "Kıdem ve ihbar tazminatı uyuşmazlıkları",
      "İş güvencesi kapsamında fesih süreçleri yönetimi",
      "İşyeri iç yönetmelikleri ve politikaların hazırlanması",
      "İş kazası ve meslek hastalığı tazminat davaları",
    ],
  },
  {
    id: "bilisim-hukuku",
    slug: "bilisim-hukuku",
    title: "Bilişim Hukuku",
    href: "/hizmetler/bilisim-hukuku",
    description:
      "Siber suçlar, elektronik ticaret, dijital sözleşmeler ve sosyal medya hukuku alanlarında güncel uzmanlık.",
    fullDescription:
      "Dijitalleşen dünyada bilişim hukuku, her geçen gün daha kritik bir alan haline gelmektedir. ÇOLAK & KURU olarak; siber suçlar, elektronik ticaret hukuku, internet içerik düzenlemesi ve dijital sözleşmeler konularında güncel mevzuat bilgisiyle danışmanlık sunuyoruz. 6563 sayılı Elektronik Ticaret Kanunu, 5651 sayılı İnternet Kanunu ve ilgili tüm mevzuat kapsamında müvekkillerimize rehberlik ediyoruz.",
    items: [
      "Siber suçlar ve dijital delil süreçleri (bilirkişi koordinasyonu dahil)",
      "Elektronik ticaret hukuku (6563 sayılı Kanun uyumu)",
      "İnternet içerik kaldırma talepleri ve erişim engeli itirazları",
      "Dijital sözleşmeler ve elektronik imza hukuku",
      "Sosyal medya hukuku, kullanıcı hakları ve içerik yönetimi",
      "Domain, marka ve telif hakkı ihlallerinde hukuki destek",
    ],
  },
  {
    id: "kvkk",
    slug: "kvkk",
    title: "KVKK & Veri Koruma",
    href: "/hizmetler/kvkk",
    description:
      "6698 sayılı Kanun uyum danışmanlığı, VERBİS kaydı, veri ihlali bildirimi ve DPA hazırlama hizmetleri.",
    fullDescription:
      "6698 sayılı Kişisel Verilerin Korunması Kanunu, işletmeler için kapsamlı yükümlülükler doğurmaktadır. Büromuz; şirketlerin KVKK uyum süreçlerini başından sonuna kadar yönetiyor, veri işleme faaliyetlerini kayıt altına alıyor ve veri ihlali durumlarında hızlı müdahale sağlıyoruz. Ayrıca GDPR (AB Genel Veri Koruma Tüzüğü) kapsamında uluslararası veri transferlerine ilişkin danışmanlık da sunmaktayız.",
    items: [
      "KVKK uyum projelerinin tasarımı ve yönetimi",
      "VERBİS (Veri Sorumluları Sicil Bilgi Sistemi) kaydı ve güncellemesi",
      "Aydınlatma metni, gizlilik politikası ve çerez politikası hazırlanması",
      "Veri işleme sözleşmeleri (DPA) ve veri aktarım anlaşmaları",
      "Veri ihlali bildirim süreçleri ve Kurul ile yazışmalar",
      "KVKK kapsamında idari para cezalarına itiraz",
    ],
  },
];
