
import React, { useEffect, useState } from "react";
import axios from "axios";
import { addRepository } from "../../Api/Repos/postRepo";


interface Props { }

const GITHUB_USER = "satyam071";

interface RepoType {
  id: number;
  name: string;
  full_name: string;
  private: boolean;
  html_url: string;
  description: string | null;
  language: string | null;
}

interface SearchResponse {
  total_count: number;
  items: RepoType[];
}

const FetchRepos: React.FC<Props> = () => {
  const [search, setSearch] = useState("");
  const [repos, setRepos] = useState<RepoType[]>([]);
  const [selectedRepos, setSelectedRepos] = useState<RepoType[]>([]);
  const [loading, setLoading] = useState(false);



  // Fetch repositories
  useEffect(() => {
    const term = search.trim();

    if (!term) {
      setRepos([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);

      try {
        const { data } = await axios.get<SearchResponse>(
          "https://api.github.com/search/repositories",
          {
            params: {
              q: `${term} in:name user:${GITHUB_USER}`,
              per_page: 10,
            },
            headers: {
              Accept: "application/vnd.github+json",
            },
            signal: controller.signal,
          }
        );

        setRepos(data.items);
      } catch (err) {
        if (axios.isCancel(err)) return;
        console.error(err);
        setRepos([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  // Add repository
  const handleSelectRepo = (repo: RepoType) => {
    setSelectedRepos((prev) => {
      if (prev.some((item) => item.id === repo.id)) {
        return prev;
      }
      return [...prev, repo];
    });

    setSearch("");
    setRepos([]);
  };

  // Remove repository
  const handleRemoveRepo = (id: number) => {
    setSelectedRepos((prev) =>
      prev.filter((repo) => repo.id !== id)
    );
  };

  // Submit
  // const handleSubmit = async (repositories: any[]) => {
  //   console.log("Selected repositories:", selectedRepos);
  //   //posting repos
  //   try {
  //     const response = await Promise.all(
  //       repositories.map((repo) => {
  //         addRepository({
  //           githubId: repo.id,
  //           name: repo.name,
  //           fullName: repo.full_name,
  //           htmlUrl: repo.html_url,
  //           cloneUrl: repo.clone_url,
  //           homepage: repo.homepage,
  //           description: repo.description,
  //           defaultBranch: repo.default_branch,
  //           language: repo.language,
  //           private: repo.private,
  //           archived: repo.archived,
  //           ownerLogin: repo.owner.login,
  //           ownerAvatarUrl: repo.owner.avatar_url,
  //           githubCreatedAt: repo.created_at,
  //           githubUpdatedAt: repo.updated_at,
  //           pushedAt: repo.pushed_at,
  //           stars: repo.stargazers_count,
  //           forks: repo.forks_count,
  //           openIssues: repo.open_issues_count,
  //         })
  //       })
  //     )
  //     console.log(response);

  //   }catch(error){
  //     console.log(error)
  //   }

  // };

  const handleSubmit = async (repositories: RepoType[]) => {
    try {
      const response = await Promise.all(
        repositories.map((repo) =>{
          return addRepository(repo)})
      );

      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);





  return (
    <div className="flex flex-col-reverse md:flex-row w-full h-screen min-h-0 overflow-y-auto md:overflow-hidden">

      {/* Left Section - Gradient + Glassmorphism */}
      <div
        className="relative flex-1 min-w-0 min-h-[65vh] md:min-h-0
        p-5 sm:p-7 lg:p-8 xl:p-10
        flex flex-col overflow-y-auto scrollbar-none
        bg-[radial-gradient(ellipse_at_top_right,_#38BDF8_0%,_#7DD3FC_25%,_#E0F2FE_50%,_#FFFFFF_72%,_#DCE8F5_88%,_#C4D9EC_100%)]"
      >

        {/* Decorative Glow */}
        <div className="absolute top-[-100px] right-[-80px]
          w-80 h-80 rounded-full bg-white/40 blur-[100px]
          pointer-events-none" />

        <div className="absolute bottom-[-100px] left-[-80px]
          w-80 h-80 rounded-full bg-purple-400/30 blur-[100px]
          pointer-events-none" />

        {/* Main Content */}
        <div className="relative z-10 flex flex-col flex-1">

          {/* Heading */}
          <div className="mb-6 sm:mb-8">

            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.2em]
              uppercase text-slate-600  ">
              PulseOps
            </p>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold
              tracking-tight text-slate-900">
              Connect Your Repositories
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Select the GitHub repositories you want to monitor.
            </p>

          </div>

          {/* Search Section */}
          <div className="relative w-full max-w-xl">

            <div className="relative">

              <span className="absolute left-4 top-1/2
                -translate-y-1/2 text-slate-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search your GitHub repositories..."
                className="w-full rounded-2xl
                  border border-white/70
                  bg-white/40 backdrop-blur-xl
                  px-12 py-3.5 sm:py-4
                  text-sm text-slate-900 placeholder:text-slate-500
                  shadow-[0_8px_30px_rgba(31,38,135,0.08)]
                  outline-none
                  transition-all duration-300
                  focus:bg-white/60
                  focus:border-white
                  focus:ring-4 focus:ring-white/30"
              />

              {loading && (
                <div className="absolute right-4 top-1/2
                  -translate-y-1/2">
                  <div className="w-5 h-5 rounded-full
                    border-2 border-slate-400
                    border-t-slate-900 animate-spin" />
                </div>
              )}

            </div>

            {/* Search Dropdown */}
            {search.trim() && (
              <div className="absolute top-full left-0 mt-3
                w-full rounded-2xl
                bg-white/75 backdrop-blur-2xl
                border border-white/80
                shadow-[0_15px_50px_rgba(31,38,135,0.15)]
                overflow-hidden z-50">

                {loading ? (
                  <div className="p-4 text-xs sm:text-sm text-slate-600">
                    Searching repositories...
                  </div>
                ) : repos.length > 0 ? (

                  <div className="max-h-72 sm:max-h-80 overflow-y-auto">

                    {repos.map((repo) => {

                      const alreadySelected = selectedRepos.some(
                        (item) => item.id === repo.id
                      );

                      return (
                        <button
                          key={repo.id}
                          type="button"
                          disabled={alreadySelected}
                          onClick={() => handleSelectRepo(repo)}
                          className="w-full text-left p-3 sm:p-4
                            border-b border-white/70 last:border-none
                            hover:bg-white/70
                            transition-all duration-200
                            disabled:opacity-50
                            disabled:cursor-not-allowed"
                        >

                          <div className="flex items-center
                            justify-between gap-3">

                            <h3 className="text-sm font-semibold
                              text-slate-900 break-all">
                              {repo.name}
                            </h3>

                            <span className="text-[9px] sm:text-[10px]
                              tracking-wide font-semibold shrink-0
                              rounded-full px-2 sm:px-3 py-1
                              bg-white/80 text-slate-600
                              border border-white">
                              {alreadySelected
                                ? "ADDED"
                                : repo.private
                                  ? "PRIVATE"
                                  : "PUBLIC"}
                            </span>

                          </div>

                          <p className="text-[10px] sm:text-xs text-slate-500 mt-1">
                            {repo.full_name}
                          </p>

                          {repo.description && (
                            <p className="text-xs sm:text-sm text-slate-600 mt-2">
                              {repo.description}
                            </p>
                          )}

                          {repo.language && (
                            <p className="text-[10px] sm:text-xs text-slate-500 mt-2">
                              {repo.language}
                            </p>
                          )}

                        </button>
                      );
                    })}

                  </div>

                ) : (
                  <div className="p-4 text-xs sm:text-sm text-slate-600">
                    No repositories found.
                  </div>
                )}

              </div>
            )}

          </div>

          {/* Selected Repositories */}
          <div className="mt-7 sm:mt-10 flex-1">

            <div className="flex items-center justify-between mb-4 sm:mb-5 gap-2">

              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  Selected Repositories
                </h2>

                <p className="text-[10px] sm:text-xs text-slate-600 mt-1">
                  Manage your connected project list.
                </p>
              </div>

              <span className="rounded-full px-3 sm:px-4 py-1.5 sm:py-2
                bg-white/50 backdrop-blur-xl
                border border-white/80
                text-xs sm:text-sm font-semibold text-slate-800
                shadow-sm whitespace-nowrap">
                {selectedRepos.length} Selected
              </span>

            </div>

            {selectedRepos.length === 0 ? (

              /* Empty State */
              <div className="rounded-3xl p-6 sm:p-10
                bg-white/25 backdrop-blur-xl
                border border-white/60
                shadow-[0_8px_30px_rgba(31,38,135,0.06)]
                text-center">

                <div className="mx-auto mb-4 w-12 h-12 sm:w-14 sm:h-14
                  rounded-2xl bg-white/50
                  border border-white/70
                  flex items-center justify-center">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 8v8m-4-4h8" />
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                  </svg>

                </div>

                <h3 className="text-sm font-semibold text-slate-800">
                  Nothing here yet
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 mt-2">
                  Search and select repositories to get started.
                </p>

              </div>

            ) : (

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

                {selectedRepos.map((repo) => (

                  <div
                    key={repo.id}
                    className="group rounded-2xl p-4 sm:p-5
                      bg-white/40 backdrop-blur-2xl
                      border border-white/80
                      shadow-[0_8px_30px_rgba(31,38,135,0.08)]
                      hover:bg-white/60
                      hover:-translate-y-1
                      hover:shadow-[0_15px_35px_rgba(31,38,135,0.12)]
                      transition-all duration-300"
                  >

                    <div className="flex items-start
                      justify-between gap-3">

                      <div className="min-w-0">

                        <h3 className="text-sm sm:text-base font-bold text-slate-900
                          truncate">
                          {repo.name}
                        </h3>

                        <p className="text-[10px] sm:text-xs text-slate-500
                          mt-1 break-all">
                          {repo.full_name}
                        </p>

                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveRepo(repo.id)}
                        title="Remove repository"
                        className="shrink-0 w-8 h-8 rounded-full
                          bg-white/60 border border-white
                          text-slate-500
                          hover:bg-red-100 hover:text-red-600
                          transition-all duration-200
                          flex items-center justify-center"
                      >
                        ✕
                      </button>

                    </div>

                    {repo.description && (
                      <p className="text-xs sm:text-sm text-slate-600
                        mt-3 sm:mt-4 line-clamp-2">
                        {repo.description}
                      </p>
                    )}

                    <div className="flex items-center gap-2 mt-4 sm:mt-5">

                      <span className="text-[9px] sm:text-[10px]
                        font-semibold tracking-wide
                        bg-white/60 border border-white
                        rounded-full px-2.5 sm:px-3 py-1
                        text-slate-600">
                        {repo.private ? "PRIVATE" : "PUBLIC"}
                      </span>

                      {repo.language && (
                        <span className="text-[9px] sm:text-[10px]
                          font-semibold
                          bg-indigo-100/50
                          border border-indigo-200/50
                          rounded-full px-2.5 sm:px-3 py-1
                          text-indigo-800">
                          {repo.language}
                        </span>
                      )}

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

          {/* Submit Section */}
          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/50">

            <button
              type="button"
              onClick={() => handleSubmit(selectedRepos)}
              disabled={selectedRepos.length === 0}
              className="w-full rounded-full
                active:translate-y-0
                duration-300
                disabled:opacity-40
                disabled:cursor-not-allowed
                disabled:hover:translate-y-0
                border border-white/50
                bg-white/15
                px-5 sm:px-7 py-3 sm:py-3.5
                text-xs sm:text-sm lg:text-base
                font-semibold text-black
                shadow-[0_8px_32px_rgba(15,23,42,0.3),inset_0_1px_0_rgba(255,255,255,0.55)]
                backdrop-blur-xl transition-colors
                [text-shadow:0_1px_6px_rgba(0,0,0,0.4)]
                hover:bg-white/25
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
                cursor-pointer">

              Submit {selectedRepos.length > 0
                ? `${selectedRepos.length} Repositories`
                : "Repositories"}

            </button>

            <p className="text-center text-[10px] sm:text-xs
              text-slate-600 mt-3">
              Your repositories will be connected to PulseOps.
            </p>

          </div>

        </div>

      </div>

      {/* Right Section - IMAGE URL AND FIT PRESERVED */}
      <div className="relative w-full h-52 sm:h-64 md:w-[38%] lg:w-[40%] md:h-full flex-shrink-0 overflow-hidden">
        <img
          src="https://i.pinimg.com/736x/35/47/68/354768d80eed24c9d3a69c0ec5792529.jpg"
          alt="Background"
          className="w-full h-full object-cover object-[center_60%] md:object-center transition-transform duration-200"
          style={{
            transform: `translateY(${Math.min(scrollY * -0.08, -18)}px) scale(${1 + Math.min(scrollY * 0.00015, 0.025)})`,
          }}
        />
      </div>

    </div>
  );
};

export default FetchRepos;
