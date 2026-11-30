import { RevealAnimation } from "@/lib/RevealAnimation";
import Image from "next/image";

interface BestAboutCard {
  cardSrc: string;
  cardAlt: string;
  cardTitle: string;
  cardPreTitle: string;
  cardDesc: string;
}

interface BestAboutProps {
  cards: BestAboutCard[];
}

export default function BestAbout({ cards }: BestAboutProps) {
  return (
    <div className="sec-cont">
      {cards.map((item, index) => (
        <RevealAnimation key={index} delay={(index * 50) + 100} type="fade-in">
          <article
            className="mod-img-desc"
            data-aos-offset="200"
            data-aos="fade-up"
            data-aos-duration="600"
            data-aos-delay={index * 100 + (150)}
          >
            {item.cardSrc && (
              <Image
                className="image-wrap"
                src={item.cardSrc}
                alt={item.cardAlt}
                width={420}
                height={420}
              />
            )}

            <div className="data-wrap">
              <div className="card-title-wrap">
                <h3 className="title">{item.cardTitle}</h3>
                <p className="pre-title">{item.cardPreTitle}</p>
              </div>
              <div className="desc">{item.cardDesc}</div>
            </div>
          </article>
        </RevealAnimation>
      ))}
    </div>
  );
}