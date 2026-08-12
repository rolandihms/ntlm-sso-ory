export interface NtlmAuthConfig {
    clientId: string;
    issuerUrl: string;
    debug?: boolean;
    scope?: string | string[];
}

export interface ChallengeResponse {
    success: boolean;
    header: string | null
    status: number | null
    error?: string;
    cookie?: string;
}

export interface NtlmAuthResult {
    status: 'challenge' | 'success' | 'error';
    headers?: Record<string, string>;
    token?: string;
    refreshToken?: string;
    expiresIn?: number;
    scope?: string;
    tokenType?: string;
    error?: string;
    cookie?: string;
}

export interface OAuthChallenge {
    challenge: string;
}

export interface LoginResponse {
    code: string;
}

export interface TokenResponse {
    access_token: string;
    expires_in: number;
    scope: string;
    token_type: string;
    refresh_token?: string;
}
