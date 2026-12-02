const isNexusLandingPage =
  window.location.hostname === 'localhost' &&
  window.location.pathname === '/';

const bootstrap = async () => {
  if (isNexusLandingPage) {
    document.title = 'Nexus CRM - Open-Source CRM';

    await import('./modules/nexus/NexusPreview');

    return;
  }

  await import('./twenty-entry');
};

void bootstrap();