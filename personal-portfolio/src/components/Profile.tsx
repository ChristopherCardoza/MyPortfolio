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
    <aside className="max-w-3xl border m-6 border-neutral-600 bg-neutral-900 text-white p-6 rounded-lg lg:sticky">
      <div className="">
        <div className="">
          <h1 className="">Chris</h1>
          <p className="">Full-Stack Developer</p>
        </div>

        <img
          src="/Avatar.jpg"
          alt="Chris"
          className="lg:w-96 rounded-2xl object-cover"
        />
        <div className="">
          <p className="">Specialization:</p>
          <p className="">Full-Stack Developer</p>
        </div>
      </div>
    </aside>
  );
};
