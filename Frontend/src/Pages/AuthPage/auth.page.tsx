import heroImage from "../../assets/hero_image.jpg";
import authUser from "../../Api/Auth/User.auth";




type AuthProps = {
  onGithubSignIn?: () => void;
};

const GithubMark: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const AuthPage: React.FC<AuthProps> = ({ onGithubSignIn }) => {










  const handleGithub = async () => {

    try {
      const user = await authUser();
      console.log(user);

    } catch (err) {

      console.error(err)

    }



    if (onGithubSignIn) return onGithubSignIn();
    // Replace with your OAuth redirect, e.g. window.location.href = "/api/auth/github";
    console.log("Sign up with GitHub");
  };

  return (
    <main className="font-jakarta relative isolate flex min-h-dvh flex-col items-center justify-between overflow-hidden px-6 py-16 text-center sm:py-24">
      {/* Full-screen background */}
      <img
        src={heroImage}
        alt=""
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      {/* Light on the sky, shade on the grass so text and button stay readable */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-white/25 via-transparent to-black/35"
      />

      {/* Brand */}
      <header className="flex flex-col items-center">

        <h1 className=" mt-15 text-5xl font-extrabold tracking-tight text-ink sm:text-6xl md:text-7xl">
          PulseOps
        </h1>
        <p className="mt-3 max-w-md text-base font-medium text-ink/80 sm:text-lg">
          Every deployment, build and incident in one calm view.
        </p>
      </header>

      {/* Action */}
      <button
        type="button"
        onClick={handleGithub}
        className="inline-flex items-center gap-3 rounded-full border border-white/50 bg-white/15 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(15,23,42,0.3),inset_0_1px_0_rgba(255,255,255,0.55)] backdrop-blur-xl transition-colors [text-shadow:0_1px_6px_rgba(0,0,0,0.4)] hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base cursor-pointer"
      >
        <GithubMark className="size-5 shrink-0" />
        Sign up with GitHub
      </button>
    </main>
  );
};

export default AuthPage;