import { useCallback, useEffect, useState } from 'react';

/*
  A pop-up (the reply form, a full-size photo) that the phone's back button
  closes, instead of leaving the site.

  show() adds one step to the browser history at the moment of the tap (some
  phones ignore history steps that are not tied to a tap). Pressing back removes
  that step and closes the pop-up. hide() closes it with a button, by tapping
  outside or by sending the form, and removes the step too, so history stays tidy.

  const [open, show, hide] = usePopup();
*/
export function usePopup() {
  const [open, setOpen] = useState(false);

  const show = useCallback(() => {
    // A reload while viewing a photo can leave its history entry in place.
    if (!window.history.state?.popup) window.history.pushState({ popup: true }, '');
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    if (window.history.state?.popup) window.history.back(); // the popstate below closes it
    else setOpen(false);
  }, []);

  useEffect(() => {
    const onPop = () => setOpen(Boolean(window.history.state?.popup));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return [open, show, hide];
}
