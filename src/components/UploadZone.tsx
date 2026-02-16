import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

const UploadZone = () => {
  return (
    <div className="w-full max-w-3xl mx-auto mt-16">
      {/* Upload Box */}
      <div
        className="
        relative rounded-3xl
        border border-black/10
        bg-[#F4F1EC]
        p-20
        text-center
        shadow-[0_20px_60px_rgba(0,0,0,0.06)]
        "
      >
        <Upload className="w-12 h-12 mx-auto mb-6 text-black/40" />

        <h3 className="text-2xl font-semibold text-black mb-3">
          AI Contract Analysis
        </h3>

        <p className="text-black/60 mb-8">
          Secure document analysis launching soon.
        </p>

        <Button
          size="lg"
          className="
          rounded-full px-12 py-6
          bg-black text-white
          shadow-[0_10px_30px_rgba(0,0,0,0.15)]
          cursor-not-allowed
          opacity-80
          "
          disabled
        >
          Coming Soon
        </Button>
      </div>
    </div>
  );
};

export default UploadZone;
