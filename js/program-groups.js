document.querySelectorAll('.program-groups').forEach((list) => {
  const groups = Array.from(list.querySelectorAll('.program-group'));

  groups.forEach((group) => {
    group.querySelector('summary').addEventListener('click', () => {
      // Let the browser open this group and close the previous one first.
      if (group.open || !groups.some((other) => other !== group && other.open)) return;

      requestAnimationFrame(() => {
        if (group.open) group.querySelector('summary').scrollIntoView({ block: 'start', behavior: 'instant' });
      });
    });
  });
});
