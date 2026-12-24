import type { NextConfig } from "next";

import { createConfiguredInvitationRewrites } from "./src/shared/config/env";
import { ROUTES } from "./src/shared/config/routes";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: ROUTES.legacyInvitationsWedding,
        destination: ROUTES.invitationsWedding,
        permanent: true,
      },
      {
        source: `${ROUTES.legacyInvitationsWedding}/:path*`,
        destination: `${ROUTES.invitationsWedding}/:path*`,
        permanent: true,
      },
      {
        source: ROUTES.legacyInvitationsFifteen,
        destination: ROUTES.invitationsXv,
        permanent: true,
      },
      {
        source: `${ROUTES.legacyInvitationsFifteen}/:path*`,
        destination: `${ROUTES.invitationsXv}/:path*`,
        permanent: true,
      },
      {
        source: ROUTES.legacyInvitationsBirthday,
        destination: ROUTES.invitationsBirthday,
        permanent: true,
      },
      {
        source: `${ROUTES.legacyInvitationsBirthday}/:path*`,
        destination: `${ROUTES.invitationsBirthday}/:path*`,
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return createConfiguredInvitationRewrites();
  },
};

export default nextConfig;
