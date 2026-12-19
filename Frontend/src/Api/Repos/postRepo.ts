import axios from "axios";

import {BASE_URL} from "../BASE_URL";

export interface Repository {
  githubId: number;
  name: string;
  fullName: string;
  htmlUrl: string;
  cloneUrl: string;
  homepage?: string | null;
  description?: string | null;
  defaultBranch: string;
  language?: string | null;
  private: boolean;
  archived: boolean;
  ownerLogin: string;
  ownerAvatarUrl?: string | null;
  githubCreatedAt: string;
  githubUpdatedAt: string;
  pushedAt?: string | null;
  stars: number;
  forks: number;
  openIssues: number;
}

export const addRepository = async (repo: Repository) => {
  const response = await axios.post(
    "http://localhost:3000/api/repos",
    repo,
    {
      withCredentials: true
    }
  );

  return response.data;
};