import PageHeader from '../components/PageHeader.jsx';
import GallerySection from '../components/GallerySection.jsx';
import AboutSection from '../components/AboutSection.jsx';

/**
 * Dedicated PRATIGYA Season 1 Gallery & Heritage Page (`/gallery`).
 */
export default function GalleryPage() {
  return (
    <div className="page-enter">
      <PageHeader
        eyebrow="ARCHIVE · 2079 BS"
        title="PRATIGYA Season 1 Gallery"
        description="Look back at the project demonstrations, civil engineering models, and official Engineering Darpan moments from PRATIGYA Season 1 at Far Western University."
        badge="ARCHIVE // 07 HIGHLIGHTS"
        currentLabel="Gallery"
      />

      <GallerySection />
      <AboutSection />
    </div>
  );
}
