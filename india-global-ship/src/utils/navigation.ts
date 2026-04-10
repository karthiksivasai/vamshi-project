import { useNavigate } from 'react-router-dom';

export const useNavigationWithScroll = () => {
  const navigate = useNavigate();

  const navigateToTop = (path: string) => {
    navigate(path);
    // Scroll to top after navigation
    setTimeout(() => {
      try {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'smooth'
        });
      } catch (error) {
        window.scrollTo(0, 0);
      }
    }, 100);
  };

  return { navigateToTop };
}; 