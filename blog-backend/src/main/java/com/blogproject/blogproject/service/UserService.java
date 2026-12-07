package com.blogproject.blogproject.service;

import com.blogproject.blogproject.dtos.UserDTO;
import com.blogproject.blogproject.dtos.UserLogin;
import com.blogproject.blogproject.dtos.UserResponseDTO;
import com.blogproject.blogproject.entities.User;
import com.blogproject.blogproject.enums.UserRole;
import com.blogproject.blogproject.repository.UserRepository;
import com.blogproject.blogproject.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
@RequiredArgsConstructor
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    public UserResponseDTO register(UserDTO userDTO) {
        String email = userDTO.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email is already registered");
        }

        // Public registration must never allow privilege escalation.
        User user = User.builder()
                .name(userDTO.getName().trim())
                .email(email)
                .password(passwordEncoder.encode(userDTO.getPassword()))
                .role(UserRole.READER)
                .build();

        User savedUser = userRepository.save(user);
        return UserResponseDTO.builder()
                .id(savedUser.getId())
                .name(savedUser.getName())
                .email(savedUser.getEmail())
                .role(savedUser.getRole())
                .passwordChangedAt(savedUser.getPasswordChangedAt())
                .profileId(savedUser.getProfileId())
                .build();
    }

    @Transactional(readOnly = true)
    public String login(UserLogin userLogin) {
        String email = userLogin.getEmail().trim().toLowerCase();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Invalid username or password"));

        if (!passwordEncoder.matches(userLogin.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid username or password");
        }

        return jwtUtil.generateToken(user.getEmail(), user.getRole());
    }

    @Transactional(readOnly = true)
    public boolean emailExists(String email) {
        return userRepository.existsByEmail(email.trim().toLowerCase());
    }

    @Transactional(readOnly = true)
    public boolean checkPassword(String email, String rawPassword) {
        return userRepository.findByEmail(email.trim().toLowerCase())
                .map(user -> passwordEncoder.matches(rawPassword, user.getPassword()))
                .orElse(false);
    }

    @Transactional(readOnly = true)
    public UserRole getRole(String email) {
        return userRepository.findByEmail(email.trim().toLowerCase())
                .map(User::getRole)
                .orElse(null);
    }

    public void changePassword(String email, String currentPassword, String newPassword) {
        User user = userRepository.findByEmail(email.trim().toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new IllegalArgumentException("Current password is incorrect");
        }
        if (newPassword == null || newPassword.length() < 12) {
            throw new IllegalArgumentException("New password must contain at least 12 characters");
        }
        if (passwordEncoder.matches(newPassword, user.getPassword())) {
            throw new IllegalArgumentException("New password must be different from current password");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setPasswordChangedAt(Instant.now());
        userRepository.save(user);
    }

    @Transactional(readOnly = true)
    public boolean hasProfile(String userId) {
        return userRepository.findById(userId)
                .map(user -> user.getProfileId() != null)
                .orElse(false);
    }

    @Transactional(readOnly = true)
    public String getUsername(String email) {
        return userRepository.findByEmail(email.trim().toLowerCase())
                .map(User::getName)
                .orElse(null);
    }
}
