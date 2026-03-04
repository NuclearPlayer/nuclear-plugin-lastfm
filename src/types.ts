export type LastFmAuthToken = {
  token: string;
};

export type LastFmSession = {
  session: {
    name: string;
    key: string;
    subscriber: number;
  };
};

export type LastFmError = {
  error: number;
  message: string;
};

export type LastFmScrobbleResponse = {
  scrobbles: {
    scrobble: {
      track: { corrected: string; '#text': string };
      artist: { corrected: string; '#text': string };
      album: { corrected: string; '#text': string };
      ignoredMessage: { code: string; '#text': string };
      timestamp: string;
    };
    '@attr': {
      accepted: number;
      ignored: number;
    };
  };
};

export type LastFmNowPlayingResponse = {
  nowplaying: {
    track: { corrected: string; '#text': string };
    artist: { corrected: string; '#text': string };
    album: { corrected: string; '#text': string };
    ignoredMessage: { code: string; '#text': string };
  };
};

export type LastFmPendingAuth = {
  token: string;
  waitingForApproval: true;
};

export type LastFmConnectedAuth = {
  sessionKey: string;
  username: string;
};

export type LastFmAuthState = LastFmPendingAuth | LastFmConnectedAuth | null;
