import { CONFIG } from 'src/config-global';

import { StoriesView } from 'src/sections/stories/view/stories-view';

// ----------------------------------------------------------------------

export default function StoriesPage() {
  return (
    <>
      <title>{`Stories - ${CONFIG.appName}`}</title>

      <StoriesView />
    </>
  );
}
