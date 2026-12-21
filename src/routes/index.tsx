import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { NeuralBrainVisual } from "@/components/NeuralBrainVisual";
import heroOrb from "@/assets/hero-orb.jpg";

const RESUME_HREF =
  "data:application/pdf;base64,JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUiAvRjMgNyAwIFIgL0Y0IDggMCBSCj4+CmVuZG9iago=";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karthikeyan Y — AI Engineer" },
      {
        name: "description",
        content:
          "Karthikeyan Y builds end-to-end Generative AI, NLP, and Machine Learning applications. Selected work and contact.",
      },
    ],
  }),
  component: Index,
});
