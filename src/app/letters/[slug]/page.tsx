import { letters, beginningContent, memoriesContent, meaningContent, openWhenContent, birthdayContent } from '@/lib/letters';
import LetterPage from '@/components/LetterPage';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return letters.map((letter) => ({
    slug: letter.slug,
  }));
}

export default function Page({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const letter = letters.find((l) => l.slug === slug);
  const letterIndex = letters.findIndex((l) => l.slug === slug);

  if (!letter) {
    notFound();
  }

  const prevLetterSlug = letterIndex > 0 ? letters[letterIndex - 1].slug : null;
  const nextLetterSlug = letterIndex < letters.length - 1 ? letters[letterIndex + 1].slug : null;

  let content;
  switch (letter.type) {
    case 'beginning':
      content = beginningContent;
      break;
    case 'memories':
      content = memoriesContent;
      break;
    case 'meaning':
      content = meaningContent;
      break;
    case 'open-when':
      content = openWhenContent;
      break;
    case 'birthday':
        content = birthdayContent;
        break;
    default:
      content = {};
  }

  return (
    <LetterPage
      letter={letter}
      content={content}
      prevLetterSlug={prevLetterSlug}
      nextLetterSlug={nextLetterSlug}
    />
  );
}
