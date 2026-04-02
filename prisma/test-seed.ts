import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Hero Slides
  await prisma.heroSlide.createMany({
    data: [
      { imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1600", alt: "MTM Healthcare Hero 1", order: 0, isActive: true },
      { imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1600", alt: "MTM Healthcare Hero 2", order: 1, isActive: true },
    ],
  });

  // FAQ
  await prisma.fAQ.createMany({
    data: [
      { question: "Apa saja layanan yang tersedia di MTM Healthcare?", answer: "MTM Healthcare menyediakan layanan konsultasi kesehatan, pemeriksaan kesehatan, konsultasi obat, layanan apotek, produk kesehatan, dan layanan klinik.", category: "general", order: 0, isActive: true },
      { question: "Apakah MTM Healthcare melayani BPJS?", answer: "Ya, kami melayani pasien BPJS Kesehatan sesuai prosedur yang berlaku di fasilitas kesehatan mitra kami.", category: "general", order: 1, isActive: true },
      { question: "Bagaimana cara memesan layanan kesehatan MTM?", answer: "Anda dapat memesan layanan melalui WhatsApp resmi kami, e-commerce Tokopedia, atau langsung datang ke apotek terdekat.", category: "general", order: 2, isActive: true },
      { question: "Apakah tersedia layanan antar obat ke rumah?", answer: "Ya, kami menyediakan layanan antar obat ke rumah khusus area Jabodetabek. Hubungi WhatsApp kami untuk informasi lebih lanjut.", category: "general", order: 3, isActive: true },
    ],
  });

  // Achievements
  await prisma.achievement.createMany({
    data: [
      { imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400", text: "10.000+ Pasien Terlayani", order: 0 },
      { imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400", text: "5 Cabang Apotek", order: 1 },
      { imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=400", text: "Penghargaan Apotek Terbaik 2024", order: 2 },
      { imageUrl: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=400", text: "Mitra BPJS Resmi", order: 3 },
    ],
  });

  // Blog Posts
  await prisma.blogPost.createMany({
    data: [
      {
        title: "Memahami Telemedisin: Masa Depan Layanan Kesehatan di Indonesia",
        description: "Seiring meningkatnya adopsi digital, telemedisin menjadi jembatan antara pasien dan spesialis. Pelajari bagaimana platform MTM Healthcare merevolusi akses ke layanan kesehatan berkualitas.",
        content: "<p>Telehealth is transforming healthcare in Indonesia, bringing specialists directly to patients across the archipelago.</p><p>Our platform enables video consultations, digital prescriptions, and integrated medical records for seamless care.</p>",
        category: "Digital Health",
        imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200",
        status: "published",
        publishedAt: new Date("2026-03-15"),
      },
      {
        title: "5 Tips Penting Mengelola Diabetes Secara Efektif",
        description: "Panduan komprehensif dari Kepala Endokrinologi kami tentang diet, olahraga, dan manajemen obat untuk kontrol gula darah yang lebih baik.",
        category: "Wellness",
        imageUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800",
        status: "published",
        publishedAt: new Date("2026-03-10"),
      },
      {
        title: "Pentingnya Skrining Kanker Sejak Dini",
        description: "Mengapa deteksi dini menyelamatkan jiwa. Memahami berbagai jenis skrining yang tersedia di Pusat Diagnostik MTM.",
        category: "Oncology",
        imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
        status: "published",
        publishedAt: new Date("2026-03-05"),
      },
      {
        title: "Kesehatan Mental di Tempat Kerja: Mengenali Burnout",
        description: "Stres kerja semakin meningkat. Pelajari cara mengidentifikasi tanda-tanda awal burnout dan temukan strategi koping praktis untuk keseimbangan hidup yang lebih sehat.",
        category: "Mental Health",
        imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
        status: "published",
        publishedAt: new Date("2026-02-28"),
      },
    ],
  });

  // Events
  await prisma.event.createMany({
    data: [
      {
        title: "MTM Healthcare Annual Health Symposium 2026",
        description: "Simposium tahunan yang mempertemukan profesional medis, pakar industri, dan inovator layanan kesehatan untuk satu hari penuh berbagi pengetahuan tentang masa depan layanan kesehatan terpadu di Indonesia.",
        imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200",
        status: "published",
        publishedAt: new Date("2026-04-15"),
      },
      {
        title: "Free Community Health Screening Drive",
        description: "Program pemeriksaan kesehatan gratis untuk masyarakat umum mencakup cek tekanan darah, gula darah, dan konsultasi kesehatan dasar.",
        imageUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800",
        status: "published",
        publishedAt: new Date("2026-03-20"),
      },
      {
        title: "Pediatric Health & Nutrition Workshop",
        description: "Workshop kesehatan anak dan nutrisi untuk orang tua, dipandu oleh dokter spesialis anak dan ahli gizi berpengalaman.",
        imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
        status: "published",
        publishedAt: new Date("2026-03-10"),
      },
      {
        title: "MTM Staff Award Night 2026",
        description: "Malam penghargaan tahunan untuk mengakui dan merayakan dedikasi dan pencapaian luar biasa dari seluruh tim MTM Healthcare.",
        imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
        status: "published",
        publishedAt: new Date("2026-02-25"),
      },
    ],
  });

  // Event Slides
  await prisma.eventSlide.createMany({
    data: [
      { imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200", order: 0 },
      { imageUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200", order: 1 },
      { imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200", order: 2 },
    ],
  });

  // Social Links
  await prisma.socialLink.createMany({
    data: [
      { platform: "instagram", href: "https://www.instagram.com/mtm.healthcare/", order: 0 },
      { platform: "whatsapp", href: "https://wa.me/62859106528909", order: 1 },
      { platform: "linkedin", href: "https://www.linkedin.com/company/mtm-healthcare", order: 2 },
      { platform: "tiktok", href: "https://www.tiktok.com/@mtm.healthcare", order: 3 },
    ],
  });

  // About Stats
  await prisma.aboutStat.createMany({
    data: [
      { value: "10K+", label: "Pasien Terlayani", order: 0 },
      { value: "5", label: "Cabang Apotek", order: 1 },
      { value: "50+", label: "Tenaga Medis Profesional", order: 2 },
      { value: "8+", label: "Tahun Pengalaman", order: 3 },
    ],
  });

  console.log("✅ Test seed complete — all content tables populated.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
