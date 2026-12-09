import { pets, petsSection, publicUrl } from "@/data/site";

import { SectionHeading } from "./SectionHeading";

export function Pets() {
  return (
    <section className="pets" id="pets">
      <div className="container">
        <SectionHeading
          kicker={petsSection.kicker}
          title={petsSection.title}
          lead={petsSection.lead}
        />
        <div className="pet-grid">
          {pets.map((pet) => (
            <article className="pet-card rv" key={pet.species}>
              <div className="pet-frame">
                <span
                  className="pet-logo"
                  style={{ left: pet.logoAt.x, top: pet.logoAt.y }}
                >
                  <img src={publicUrl(pet.logo)} alt="" />
                </span>
                <img
                  className="pet-art"
                  src={publicUrl(pet.image)}
                  alt={pet.imageAlt}
                  width={900}
                  height={900}
                />
              </div>
              <h3>{pet.species}</h3>
              <p>{pet.action}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
