[🇫🇷 En Français](README_FR.md)

# The Lasting Phone
### Overview

**The Lasting Phone** is an open-source animation project to raise awareness about the impact and longevity of smartphones. Participants compare the age of their devices in a fun and interactive way!

### Live

[ttb.les-enovateurs.com](https://ttb.les-enovateurs.com/), opened with your event's `?event=<slug>`.

### How It Works

1. **Scan the QR code**: at the booth, participants scan the event QR code (`?event=<slug>`).
2. **Enter the phone**: they type their phone's brand, model and manufacturing date. A [help page](https://ttb.les-enovateurs.com/aide-telephone.html) (FR) explains where to find it.
3. **Ranking**: they instantly see their rank, oldest first. Rank 1 holds "the lasting phone".
4. **Follow-up**: those who agree are contacted if their phone wins, and can subscribe to the Les e-novateurs newsletter.

### Stack

Static pages (Vite + TypeScript, Les e-novateurs design tokens in `frontend/public/charte.css`), API and database on Cloudflare Workers + D1 (`worker/`, `migrations/`).

`frontend/enovateurs/` holds the association's own pages (social bio link, quote form, volunteering), unrelated to the game: delete that folder if you reuse the project ([details](frontend/enovateurs/README.md), FR).

### Contributing

Contributions are welcome! Please open an issue or submit a pull request for suggestions and improvements.

### License

This project is open source and available under the [MIT License](LICENSE).
