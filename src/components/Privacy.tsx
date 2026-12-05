import { useState } from "react";

const Privacy = () => {
  const [showPrivacyNote, setShowPrivacyNote] = useState(false);

  return (
    <footer className="mt-10 border-t border-(--color-border) py-5">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-normal ">
          © {new Date().getFullYear()} Vatsalya Singh. All rights reserved.
        </p>

        <div>
          <button
            type="button"
            onClick={() => setShowPrivacyNote(true)}
            className="hover:underline text-normal cursor-pointer"
          >
            Privacy
          </button>

          {showPrivacyNote && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
              <div className="w-full max-w-sm border border-(--color-border) p-5 bg-black shadow-xl">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-normal" >
                    Privacy Notice
                  </p>

                  <button
                    type="button"
                    onClick={() => setShowPrivacyNote(false)}
                    className="hover:text-(--color-bold-text) text-normal cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <p className="leading-5 text-normal">
                  This portfolio is a personal website created to showcase my
                  work, projects, and professional interests.
                  <br />
                  <br />
                  I use posthog Analytics to understand website traffic and
                  improve the experience. Some features may rely on third-party
                  services such as GitHub, Google Fonts, and external visual
                  effects, which may process basic technical information.
                  <br />
                  <br />I do not sell personal information or use it for
                  advertising. Contact details are provided solely for
                  professional communication and project-related discussions.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Privacy;
