import { CONFIG } from 'src/config-global';

import { StoryBatchOrderView } from 'src/sections/stories/view/story-batch-order-view';

// ----------------------------------------------------------------------

export default function StoryBatchOrderPage() {
  return (
    <>
      <title>{`Story Batch Order - ${CONFIG.appName}`}</title>

      <StoryBatchOrderView />
    </>
  );
}
