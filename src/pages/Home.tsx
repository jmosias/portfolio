import Button from "../components/button";
import Tags from "../components/Tags";
import DefaultLayout from "../layouts/DefaultLayout";
import {
  CopyIcon,
  GithubLogoIcon,
  DeviceRotateIcon,
  DotsThreeIcon,
  ArrowSquareOutIcon,
} from "@phosphor-icons/react";

function Home() {
  return (
    <DefaultLayout>
      <header className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <Button>
            <GithubLogoIcon color="currentColor" size={14} />
          </Button>
          <Button>
            hello@osias.dev
            <CopyIcon color="currentColor" size={14} />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            wait, who is this?
            <DeviceRotateIcon color="currentColor" size={21} />
          </Button>
        </div>
      </header>
      <main className="h-full flex flex-col lg:flex-row justify-center items-center gap-18 lg:gap-40">
        <div className="flex flex-col gap-2">
          <h1 className="text-5xl lg:text-7xl uppercase font-black leading-10 lg:leading-15 tracking-tighter text-right">
            I build
            <br />
            <span className="text-primary">full-stack</span>
            <br />
            projects
          </h1>
          <div className="flex items-center gap-2 justify-end">
            <Tags tags={["ts", "react", "node"]}></Tags>
            <Button>
              <DotsThreeIcon color="currentColor" size={14} />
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
            00 &nbsp;I also build <br />
            <span className="font-bold text-white">
              &nbsp;&nbsp;&nbsp;&nbsp;open source tools
            </span>
            <br />
            <span className="flex">
              &nbsp;&nbsp;&nbsp;&nbsp;@&nbsp;
              <a
                className="flex items-center gap-2 underline text-primary"
                href="allneos.org"
                target="_blank"
              >
                allneos.org{" "}
                <ArrowSquareOutIcon color="currentColor" size={14} />
              </a>
            </span>
          </p>
        </div>
      </main>
    </DefaultLayout>
  );
}

export default Home;
