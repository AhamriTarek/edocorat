package com.edocorat.edocorat.model;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.HashSet;
import java.io.Serializable;
import java.util.Collection;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
@Entity
@Table(name = "auth_user")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class User implements UserDetails, Serializable {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @JsonIgnore
    @Column(nullable = false, length = 128)
    private String password;
    @Column(name = "last_login") private LocalDateTime lastLogin;
    @Column(name = "is_superuser", nullable = false) private Boolean isSuperuser;
    @Column(nullable = false, unique = true, length = 150) private String username;
    @Column(name = "first_name", nullable = false, length = 150) private String firstName;
    @Column(name = "last_name", nullable = false, length = 150) private String lastName;
    @Column(nullable = false, length = 254) private String email;
    @Column(name = "is_staff", nullable = false) private Boolean isStaff;
    @Column(name = "is_active", nullable = false) private Boolean isActive;
    @Column(name = "date_joined", nullable = false) private LocalDateTime dateJoined;
    @OneToMany(mappedBy = "user") @JsonIgnore private List<Candidat> candidats = new ArrayList<>();

    @ManyToMany(cascade = CascadeType.MERGE, fetch = FetchType.EAGER)
    @JoinTable(
        name = "users_roles",
        joinColumns = @JoinColumn(name = "user_id"),
        inverseJoinColumns = @JoinColumn(name = "role_id")
    )
    private Set<Role> roles = new HashSet<>();

    public Set<Role> getRoles() { return roles; }
    public void setRoles(Set<Role> roles) { this.roles = roles; }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        Set<Role> roles = getRoles();
        List<SimpleGrantedAuthority> authorities = new ArrayList<>();

        for (Role role : roles) {
            authorities.add(new SimpleGrantedAuthority(role.getName()));
        }

        return authorities;
    }
}
