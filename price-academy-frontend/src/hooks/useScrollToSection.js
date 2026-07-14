import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const useScrollToSection = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return useCallback(
    (sectionId) => {
      const hash = `#${sectionId}`;

      if (location.pathname !== "/") {
        navigate({ pathname: "/", hash }, { state: { scrollTo: sectionId } });
        return;
      }

      if (location.hash !== hash) {
        navigate({ pathname: "/", hash }, { replace: true });
      }

      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    },
    [location.hash, location.pathname, navigate],
  );
};

export default useScrollToSection;
