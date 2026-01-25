import { useState } from "react";
import Button from "../components/Button";
import Tags from "../components/Tags";
import {
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  DeviceRotateIcon,
  DotsThreeIcon,
  XIcon,
  AnchorSimpleIcon,
  ArrowSquareOutIcon,
} from "@phosphor-icons/react";

function Home({
  setVariant,
}: {
  setVariant: (variant: "default" | "semi" | "none") => void;
}) {
  const primary_tags = ["ts", "react", "node"];
  const other_tags = [
    "python",
    "posgreSQL",
    "tailwind",
    "vite",
    "tanstack",
    "next",
    "tauri",
  ];
  const [isOtherTagsHidden, setIsOtherTagsHidden] = useState(true);

  return (
    <>
      <header className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <a href="https://github.com/jmosias" target="_blank">
            <Button>
              <GithubLogoIcon color="currentColor" size={14} />
            </Button>
          </a>
          <a href="mailto:hello@osias.dev" target="_blank">
            <Button>
              <span className="hidden md:block">hello@osias.dev</span>
              <EnvelopeSimpleIcon color="currentColor" size={14} />
            </Button>
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={() => setVariant("semi")}>
            <p className="flex">
              <span className="hidden lg:block">wait,&nbsp;</span>
              <span>who</span>
              <span className="lg:hidden">?</span>
              <span className="hidden lg:block">&nbsp;is this?</span>
            </p>
            <DeviceRotateIcon color="currentColor" size={21} />
          </Button>
        </div>
      </header>
      <main className="h-full flex flex-col lg:flex-row justify-center items-center gap-18 lg:gap-40">
        <div className="flex flex-col gap-2 items-end">
          <h1 className="text-5xl lg:text-7xl uppercase font-black leading-10 lg:leading-15 tracking-tighter text-right">
            I build
            <br />
            <span className="text-primary">full-stack</span>
            <br />
            projects
          </h1>
          <div className="w-full flex flex-wrap gap-2 max-w-64 lg:max-w-96 justify-end">
            <Tags tags={primary_tags}></Tags>
            {isOtherTagsHidden ? null : <Tags tags={other_tags}></Tags>}
            <Button onClick={() => setIsOtherTagsHidden(!isOtherTagsHidden)}>
              {isOtherTagsHidden ? (
                <DotsThreeIcon color="currentColor" size={14} />
              ) : (
                <XIcon color="currentColor" size={14} />
              )}
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-2 lg:gap-4 font-mono text-white-70 leading-tight">
          <p>&nbsp;&nbsp;&nbsp;&nbsp;Experience</p>
          <p>
            03 &nbsp;
            <span className="font-bold text-white">Software Engineer</span>
          </p>
          <p>
            02 &nbsp;
            <span className="font-bold text-white">Software Engineer</span>
          </p>
          <p>
            01 &nbsp;
            <span className="font-bold text-white">Frontend Developer</span>
          </p>
          <p>
            00 &nbsp;I'm currently <br />
            <span className="flex">
              <p className="pt-1">&nbsp;&nbsp;&nbsp;&nbsp;building&nbsp;</p>
              <a
                className="flex items-center gap-2 text-primary border-b border-transparent hover:border-primary"
                href="https://anchor.allneos.org"
                target="_blank"
              >
                <AnchorSimpleIcon color="currentColor" size={14} />
                <p className="pt-1">Anchor</p>
                <ArrowSquareOutIcon color="currentColor" size={14} />
              </a>
            </span>
          </p>
        </div>
      </main>
    </>
  );
}

export default Home;
