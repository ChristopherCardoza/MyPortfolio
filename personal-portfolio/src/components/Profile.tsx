/**
 * Components
 */
import { Button } from "@/components/ui/button";

/**
 * Constants
 */
import { socialLinks } from "@/constants";

export const Profile = () => {
  return (
    <aside className="relative z-10 m-6 max-w-3xl rounded-lg border border-neutral-600 bg-neutral-900 p-6 text-white lg:sticky">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-x-6">
          <h1 className="text-2xl font-bold sm:text-3xl">Christopher Cardoza</h1>
          <p className="text-sm">Full-Stack Developer</p>
        </div>

        <img
          src={`${import.meta.env.BASE_URL}Avatar.jpg`}
          alt="Chris"
          className="mx-auto w-full rounded-2xl object-cover lg:w-96"
        />
        <div className="mt-6">
          <p
            className="text-sm 
          text-neutral-300"
          >
            Specialization:
          </p>
          <p className="text-lg capitalize">Full-Stack Developer</p>
        </div>
        <div>
          <p
            className="text-sm 
          text-neutral-300"
          >
            Based in:
          </p>
          <p className="text-lg capitalize">Montreal, QC</p>
        </div>

        <div className="flex gap-3 pt-2 text-neutral-500">
          {socialLinks.map((social) => {
            const SocialIcon = social.icon;

            return (
              <a
                key={social.label}
                href={social.link}
                className="hover:text-primary border-2 border-neutral-500 p-2 rounded-full hover:border-primary transition duration-200"
              >
                <SocialIcon className="size-6" />
              </a>
            );
          })}
        </div>

        <Button asChild className="mt-2" size="lg">
          <a href="#contact">Let's Work!</a>
        </Button>
      </div>
    </aside>
  );
};
