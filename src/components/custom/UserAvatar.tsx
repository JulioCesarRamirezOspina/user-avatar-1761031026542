'use client';

import React from 'react';

export interface UserAvatarProps {
  size?: number;
  name?: string;
  imageUrl?: string;
}

export function UserAvatar({ size = 40, name = 'User', imageUrl }: UserAvatarProps) {
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  const avatarStyle = {
    width: size,
    height: size,
    borderRadius: '50%',
    backgroundColor: '#ddd',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#333',
    fontSize: size / 2.5,
    fontWeight: 'bold',
    overflow: 'hidden',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  return (
    <div style={avatarStyle} className="">
      {imageUrl ? (
        <img src={imageUrl} alt={name} style={imageStyle} />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

export default UserAvatar;
export { UserAvatar };