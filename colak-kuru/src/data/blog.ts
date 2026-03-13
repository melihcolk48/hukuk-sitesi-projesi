export type BlogPost = {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  author: string;
  content: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "kvkk-2024-guncellemeler",
    date: "12 Ocak 2024",
    category: "KVKK",
    title: "KVKK'da 2024 Değişiklikleri: İşletmenizi Etkileyen Yeni Yükümlülükler",
    excerpt:
      "Kişisel Verileri Koruma Kurulu'nun 2024 başında yayımladığı yeni rehber kararlar, özellikle e-ticaret sektöründe faaliyet gösteren işletmeler için ciddi yükümlülükler doğurmaktadır.",
    readTime: "6 dk okuma",
    author: "ÇOLAK & KURU Avukatlık Ortaklığı",
    content: `
Kişisel Verileri Koruma Kurulu'nun 2024 başında yayımladığı yeni rehber kararlar, özellikle e-ticaret sektöründe faaliyet gösteren işletmeler için ciddi yükümlülükler doğurmaktadır.

## Yeni Yükümlülüklerin Kapsamı

Kurul'un son kararları incelendiğinde, üç temel alanda önemli değişiklikler yapıldığı görülmektedir. Bu değişiklikler, özellikle büyük veri işleyen şirketleri doğrudan etkilemektedir.

### VERBİS Kayıt Yükümlülükleri

Veri Sorumluları Sicil Bilgi Sistemi'ne (VERBİS) kayıt yükümlülüğü kapsamında yapılan güncellemeler, daha önce muafiyet kapsamında bulunan bazı işletmelerin artık sisteme kayıt yaptırmasını zorunlu kılmaktadır.

### Açık Rıza Mekanizmaları

Açık rıza alınma biçimlerine ilişkin yeni standartlar belirlenmiş; önceden işaretlenmiş onay kutuları ve toplu rıza uygulamaları geçersiz sayılmaktadır.

> Veri sahiplerinin haklarını etkin biçimde kullanabilmesi için şirketlerin iç süreçlerini gözden geçirmesi artık bir tercih değil, yasal zorunluluktur.

## Pratik Adımlar

İşletmenizin 2024 yükümlülüklerine uyum sağlaması için atılması gereken adımlar şunlardır:

1. Mevcut aydınlatma metinlerinin ve gizlilik politikalarının gözden geçirilmesi
2. Açık rıza mekanizmalarının yeniden yapılandırılması
3. Veri işleme envanterinin güncellenmesi
4. Çalışan farkındalık eğitimlerinin yapılması

Bu süreçlerde profesyonel hukuki destek almak, hem idari para cezalarından korunmak hem de müşteri güvenini korumak açısından kritik önem taşımaktadır.
    `.trim(),
  },
  {
    slug: "ticari-sozlesme-kritik-maddeler",
    date: "28 Aralık 2023",
    category: "Ticaret Hukuku",
    title: "Ticari Sözleşmelerde Dikkat Edilmesi Gereken 5 Kritik Madde",
    excerpt:
      "Her ticari ilişkinin temelini oluşturan sözleşmelerde gözden kaçırılabilecek maddeler, ilerleyen süreçte ciddi hukuki ve mali sonuçlar doğurabilir.",
    readTime: "8 dk okuma",
    author: "ÇOLAK & KURU Avukatlık Ortaklığı",
    content: `
Her ticari ilişkinin temelini oluşturan sözleşmelerde gözden kaçırılabilecek maddeler, ilerleyen süreçte ciddi hukuki ve mali sonuçlar doğurabilir.

## Sözleşmelerde Dikkat Edilmesi Gereken Alanlar

Ticari sözleşmeler hazırlanırken en sık göz ardı edilen, ancak uyuşmazlık durumunda en belirleyici olan beş maddeyi inceliyoruz.

### 1. Mücbir Sebep Klozları

Pandemi döneminde önemi bir kez daha anlaşılan mücbir sebep düzenlemeleri, sözleşmenin nasıl yönetileceğini belirler. Kapsamının dar ya da geniş tutulması, ilerleyen süreçte tarafların pozisyonunu doğrudan etkiler.

### 2. Tazminat Sınırlama Hükümleri

Liability cap olarak da bilinen tazminat sınırlama hükümleri, özellikle teknoloji ve hizmet sözleşmelerinde kritik önem taşır. Bu sınırların nasıl belirleneceği, tarafların pazarlık gücüne ve sektörün özelliklerine bağlıdır.

### 3. Uyuşmazlık Çözüm Mekanizmaları

> Sözleşmeye uygun bir tahkim veya arabuluculuk klozu eklemek, ilerleyen dönemde hem zaman hem de maliyet açısından büyük tasarruf sağlar.

### 4. Fesih Koşulları

Hangi durumlarda ve nasıl fesih yapılabileceğinin net olarak belirlenmesi, tarafların haklarını güvence altına alır.

### 5. Gizlilik ve Rekabet Yasakları

Özellikle çalışan ve iş ortaklıklarında ticari sırların korunması büyük önem taşımaktadır.

## Sonuç

Bu maddelerin doğru hazırlanması, ilerleyen dönemde yaşanabilecek uyuşmazlıkları büyük ölçüde önleyebilir. Profesyonel hukuki destek, uzun vadede ciddi maliyet tasarrufu sağlar.
    `.trim(),
  },
  {
    slug: "ise-iade-davasi-sureci",
    date: "15 Aralık 2023",
    category: "İş Hukuku",
    title: "İşe İade Davası Süreci: Adım Adım Hukuki Rehber",
    excerpt:
      "Haksız fesih durumunda çalışanların başvurabileceği işe iade davası, belirli süre ve şartlara bağlıdır. Dava sürecinin nasıl ilerlediğini detaylı olarak inceliyoruz.",
    readTime: "10 dk okuma",
    author: "ÇOLAK & KURU Avukatlık Ortaklığı",
    content: `
Haksız fesih durumunda çalışanların başvurabileceği işe iade davası, belirli süre ve şartlara bağlıdır.

## İşe İade Davasının Koşulları

İşe iade davası açabilmek için bazı temel koşulların yerine getirilmesi gerekmektedir. Bu koşullar 4857 sayılı İş Kanunu'nda açıkça düzenlenmiştir.

### Kim Başvurabilir?

- En az 6 ay kıdemi bulunan işçiler
- 30 veya daha fazla işçi çalıştıran işyerlerindeki çalışanlar
- Belirsiz süreli iş sözleşmesiyle çalışanlar

### Süre Sınırlı!

> İşe iade davası açmak için fesih bildiriminin tebliğinden itibaren **1 ay** içinde arabulucuya başvurulması zorunludur. Bu süre hak düşürücü niteliktedir.

## Süreç Nasıl İşler?

### Arabuluculuk Aşaması

İlk adım arabuluculuktur. Arabuluculuk görüşmeleri genellikle 3 hafta içinde tamamlanır. Taraflar anlaşamazsa, arabuluculukta anlaşamama tutanağı düzenlenir.

### Dava Aşaması

Arabuluculuk başarısız olursa, arabuluculuk son tutanağının düzenlenmesinden itibaren 2 hafta içinde iş mahkemesinde dava açılmalıdır.

### Karar ve Sonuçları

Mahkeme işe iade kararı verirse, işveren kararın kesinleşmesinden itibaren 10 iş günü içinde çalışanı göreve başlatmak zorundadır.

## Pratik Öneriler

İşten çıkarıldığınızda haklarınızı korumak için:

1. Fesih bildirimini yazılı olarak alın
2. Süre hesabını hemen yapın
3. Hukuki danışmanlık alın
4. Tüm iş ilişkisine ait belgeleri koruyun

Dava sürecinde bir avukattan destek almak, hem süreyi hem de sonucu olumlu yönde etkileyecektir.
    `.trim(),
  },
];

export const categories = ["Tümü", "KVKK", "Ticaret Hukuku", "İş Hukuku", "Ceza Hukuku", "Bilişim Hukuku"];
