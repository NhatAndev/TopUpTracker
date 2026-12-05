export const toggleDialog = (setShowDialog, dialog) => {
    document.addEventListener("click", (e) => {
        if (e.target.closest(dialog))
        {
            setShowDialog(true);
            return;
        }
        setShowDialog(false);
    });

    return () =>
        document.removeEventListener(() => {
            setShowDialog(false);
        });
};
