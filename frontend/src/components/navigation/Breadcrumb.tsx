import { useMatches } from 'react-router-dom';
import SmoothLink from './SmoothLink';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/20/solid';

interface BreadcrumbMatch {
  id: string;
  pathname: string;
  params: Record<string, string>;
  data: unknown;
  handle?: {
    crumb?: (data: any) => { label: string; path?: string };
  };
}

const Breadcrumb = () => {
  const matches = useMatches() as BreadcrumbMatch[];
  
  // Get breadcrumbs from route matches
  const breadcrumbs = matches
    .filter((match): match is BreadcrumbMatch & { handle: { crumb: (data: any) => { label: string; path?: string } } } => 
      Boolean(match.handle?.crumb)
    )
    .map(match => {
      const crumb = match.handle.crumb(match.data);
      return {
        ...crumb,
        path: crumb.path || match.pathname,
        key: match.id,
      };
    });

  // Don't show breadcrumb if there's only one item (home)
  if (breadcrumbs.length <= 1) {
    return null;
  }

  return (
    <nav className="flex px-4 py-3 text-sm text-gray-600 bg-gray-50 rounded-lg mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center flex-wrap gap-y-2">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          
          return (
            <li key={crumb.key} className="flex items-center">
              {index > 0 && (
                <ChevronRightIcon 
                  className="h-4 w-4 text-gray-400 mx-2 flex-shrink-0" 
                  aria-hidden="true" 
                />
              )}
              
              {isLast ? (
                <span 
                  className="text-gray-700 font-medium truncate max-w-xs md:max-w-md" 
                  aria-current="page"
                >
                  {index === 0 ? (
                    <span className="sr-only">Home</span>
                  ) : null}
                  {crumb.label}
                </span>
              ) : (
                <SmoothLink 
                  to={crumb.path}
                  className="text-blue-600 hover:text-blue-800 transition-colors flex items-center"
                  aria-label={index === 0 ? 'Go to home' : undefined}
                  smoothScroll={true}
                  scrollOffset={20}
                >
                  {index === 0 ? (
                    <>
                      <HomeIcon className="h-4 w-4 mr-1" aria-hidden="true" />
                      <span className="sr-only">Home</span>
                    </>
                  ) : (
                    crumb.label
                  )}
                </SmoothLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
