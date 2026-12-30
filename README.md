# Credem

**Live app: https://getcredem.com**

Credem is a secure group messenger where only the intended receiver can open a Locked message, file, video, or picture.

The receiver stays hidden. No name, no phone number is shown to the group.

## How it works

1. Create or join a group with a group code.
2. Send normal messages to everyone in the group.
3. Send a Locked message for one person only. Only that receiver can open it, everyone else just sees that a Locked message was sent.
4. Locked files, pictures, and videos work the same way.

## Security

- Locked messages are encrypted in the browser before sending.
- Uses NaCl box public-key encryption for Locked messages.
- Uses AES-GCM encryption for Locked files.
- Private keys stay on the user's device and are never sent to the server.
- No phone number or real name is required.

## Tech

- HTML, CSS, and JavaScript
- Firebase for realtime messages
- TweetNaCl for encryption

## Website

Try it here: https://getcredem.com
