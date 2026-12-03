import React, { useState } from "react";
import {
  TwitterShareButton,
  TwitterIcon,
  LinkedinShareButton,
  LinkedinIcon,
  FacebookShareButton,
  FacebookIcon,
} from "react-share";
import { FaLink, FaShareAlt } from "react-icons/fa";

interface SocialShareButtonsProps {
  title: string;
  url: string;
  description?: string;
}

const SocialShareButtons: React.FC<SocialShareButtonsProps> = ({ title, url, description }) => {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const nativeShare = async () => {
    if (!navigator.share) {
      await copyLink();
      return;
    }
    try {
      await navigator.share({ title, text: description || title, url });
    } catch (err) {
      if ((err as Error).name !== "AbortError") await copyLink();
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 my-4">
      {typeof navigator !== "undefined" && "share" in navigator && (
        <button
          type="button"
          onClick={() => void nativeShare()}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:border-indigo-400 dark:border-white/15 dark:text-slate-200"
          aria-label="Share via device"
        >
          <FaShareAlt />
          Share
        </button>
      )}
      <TwitterShareButton url={url} title={title} via="S_Sarker_Suvro">
        <TwitterIcon size={40} round />
      </TwitterShareButton>
      <LinkedinShareButton url={url} title={title} summary={description} source={url}>
        <LinkedinIcon size={40} round />
      </LinkedinShareButton>
      <FacebookShareButton url={url} quote={title}>
        <FacebookIcon size={40} round />
      </FacebookShareButton>
      <button
        type="button"
        onClick={() => void copyLink()}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-slate-100 px-3 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-white/10 dark:text-slate-200"
        aria-label="Copy link"
      >
        <FaLink />
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
};

export default SocialShareButtons;
