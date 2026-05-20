package com.nexus.auth.entity;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "refresh_tokens")
public class RefreshToken {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, unique = true, length = 512)
    private String token;

    @Column(name = "expires_at", nullable = false)
    private Instant expiresAt;

    @Column(name = "created_at", updatable = false)
    private Instant createdAt = Instant.now();

    public RefreshToken() {}

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final RefreshToken rt = new RefreshToken();
        public Builder user(User v)       { rt.user = v; return this; }
        public Builder token(String v)    { rt.token = v; return this; }
        public Builder expiresAt(Instant v) { rt.expiresAt = v; return this; }
        public RefreshToken build()       { return rt; }
    }

    public UUID getId()         { return id; }
    public User getUser()       { return user; }
    public String getToken()    { return token; }
    public Instant getExpiresAt() { return expiresAt; }

    public boolean isExpired() { return Instant.now().isAfter(expiresAt); }
}
