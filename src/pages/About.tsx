import { useState } from "react";
import {
  DeviceRotateIcon,
  EyeIcon,
  EyeClosedIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
  EnvelopeSimpleIcon,
} from "@phosphor-icons/react";
import Button from "../components/Button";
import portraitTransparent from "../assets/images/portrait_transparent.png";

function About({
  setVariant,
}: {
  setVariant: (variant: "default" | "semi" | "none") => void;
}) {
  const [isHidden, setIsHidden] = useState(false);

  function handleHide() {
    setIsHidden(!isHidden);
    setVariant(isHidden ? "semi" : "none");
  }

  return (
    <>
      <main className="w-full h-full flex flex-col justify-between">
        <div className="flex items-start justify-between w-full">
          {isHidden ? (
            <div></div>
          ) : (
            <div className="text-xs md:text-base lg:text-base flex flex-col gap-4 lg:gap-8">
              <div>
                <h2 className="text-3xl md:text-5xl lg:text-7xl leading-none tracking-tighter">
                  John Mark Osias
                </h2>
                <p>
                  a <span className="text-primary">follower of Christ</span>
                </p>
              </div>
              <p>
                <span className="text-primary">consistency&nbsp;</span>
                - whether in clean code architecture <br />
                or my daily training routine
              </p>
              <p>
                i love&nbsp;
                <span className="text-primary">
                  building projects that help people
                </span>
                , <br /> when I’m not in my desktop, you can find me
                <br />
                <span className="text-primary">exercising to stay sharp</span>
              </p>
              <p>
                i enjoy&nbsp;
                <span className="text-primary">cats&nbsp;</span>
                and&nbsp;
                <span className="text-primary">strategy-focused games</span>
              </p>
            </div>
          )}
          <div className="flex flex-col items-center gap-2">
            <Button variant="ghost" onClick={() => setVariant("default")}>
              <DeviceRotateIcon color="currentColor" size={21} />
            </Button>
            <Button variant="ghost" onClick={handleHide}>
              {isHidden ? (
                <EyeClosedIcon color="currentColor" size={21} />
              ) : (
                <EyeIcon color="currentColor" size={21} />
              )}
            </Button>
          </div>
        </div>
        {isHidden ? (
          <div></div>
        ) : (
          <div className="flex items-end justify-between w-full">
            <div className="flex flex-col-reverse md:flex-row md:items-end gap-2 text-primary">
              <div className="rounded-xl lg:rounded-4xl w-28 h-28 lg:w-40 lg:h-40 bg-linear-to-br from-primary to-white-70 overflow-hidden">
                <img
                  src={portraitTransparent}
                  alt="John Mark Osias | Full Stack JS Developer"
                />
              </div>
              <a href="mailto:hello@osias.dev" target="_blank">
                <EnvelopeSimpleIcon color="currentColor" size={28} />
              </a>
              <a href="https://github.com/jmosias" target="_blank">
                <GithubLogoIcon color="currentColor" size={28} />
              </a>
              <a href="https://linkedin.com/in/john-mark-osias" target="_blank">
                <LinkedinLogoIcon color="currentColor" size={28} />
              </a>
            </div>
            <p>
              based in <span className="text-primary">the Philippines</span>
            </p>
          </div>
        )}
      </main>
    </>
  );
}

export default About;
