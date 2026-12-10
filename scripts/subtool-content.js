// Subtool page content: how-to + FAQ for each of the 26 scenario pages.
// Each entry: { howTo: [{step, text}], faqs: [{question, answer}] }
// Word budget: 150-250 words per page (English).

export const SUBTOOL_CONTENT = {
  'color-converter/hex-to-rgb': {
    howTo: [
      { step: 1, text: 'Paste or type a HEX color code (e.g. #3b82f6) into the input field.' },
      { step: 2, text: 'The tool instantly converts the hex value to its RGB equivalent (rgb(59, 130, 246)) with a live color preview.' },
      { step: 3, text: 'Click the copy button to copy the RGB value to your clipboard for use in CSS, design tools, or code.' },
    ],
    faqs: [
      { question: 'What is the difference between HEX and RGB color formats?', answer: 'HEX uses a base-16 notation (#RRGGBB) common in HTML/CSS, while RGB uses decimal values (0-255) for red, green, and blue channels. Both represent the same color space; HEX is more compact, RGB is easier to manipulate programmatically.' },
      { question: 'Can I convert HEX with alpha transparency?', answer: 'Yes. Eight-character HEX codes (#RRGGBBAA) include an alpha channel. The tool extracts the RGB portion and you can read the alpha value separately.' },
      { question: 'Is my color data sent to a server?', answer: 'No. All conversion happens locally in your browser. No data leaves your device.' },
    ],
  },
  'color-converter/rgb-to-hex': {
    howTo: [
      { step: 1, text: 'Enter RGB values (0-255) for red, green, and blue channels in the respective input fields.' },
      { step: 2, text: 'The converter instantly computes the HEX representation and displays a live color swatch.' },
      { step: 3, text: 'Copy the HEX code with one click for use in stylesheets, design systems, or HTML attributes.' },
    ],
    faqs: [
      { question: 'How does RGB to HEX conversion work mathematically?', answer: 'Each RGB channel (0-255) is converted to a two-digit hexadecimal value. For example, RGB(59, 130, 246) becomes #3b82f6 because 59→3b, 130→82, 246→f6 in base-16.' },
      { question: 'What happens if I enter values outside 0-255?', answer: 'The tool clamps out-of-range values to the nearest valid boundary (0 or 255) and shows the converted result.' },
      { question: 'Does this tool work offline?', answer: 'Yes. After the initial page load, all conversions run locally via JavaScript with no network dependency.' },
    ],
  },
  'color-converter/hex-to-hsl': {
    howTo: [
      { step: 1, text: 'Enter a HEX color code in the input field (e.g. #059669).' },
      { step: 2, text: 'The tool decomposes the hex value into HSL notation showing hue (0-360°), saturation (0-100%), and lightness (0-100%).' },
      { step: 3, text: 'Use the live preview to verify the color, then copy the HSL value for CSS hsl() functions or design tokens.' },
    ],
    faqs: [
      { question: 'When should I use HSL instead of HEX or RGB?', answer: 'HSL is ideal for design systems because hue, saturation, and lightness map to how humans perceive color. Adjusting lightness for hover states or generating palettes is more intuitive than manipulating hex digits.' },
      { question: 'What does the hue value represent?', answer: 'Hue is the angle on the color wheel: 0° is red, 120° is green, 240° is blue. Values wrap around at 360°.' },
      { question: 'Is the conversion exact or approximate?', answer: 'The conversion is mathematically exact — no rounding beyond standard CSS precision.' },
    ],
  },
  'color-converter/rgb-to-hsl': {
    howTo: [
      { step: 1, text: 'Input the red, green, and blue values (each 0-255) in the corresponding fields.' },
      { step: 2, text: 'The tool calculates hue, saturation, and lightness, displaying the result in standard CSS hsl() format.' },
      { step: 3, text: 'Copy the HSL notation or use the color preview to confirm accuracy before pasting into your stylesheet.' },
    ],
    faqs: [
      { question: 'How is HSL calculated from RGB values?', answer: 'The algorithm normalizes RGB to 0-1, finds the min/max channels to compute lightness, then derives saturation from the delta and hue from the dominant channel angle.' },
      { question: 'Can I use HSL values directly in CSS?', answer: 'Yes. Modern browsers support hsl(210, 79%, 46%) natively in all CSS properties that accept color values.' },
      { question: 'Does this tool process data on a server?', answer: 'No. All computation runs client-side in your browser with zero network transmission.' },
    ],
  },
  'compress-pdf/100kb': {
    howTo: [
      { step: 1, text: 'Drag and drop your PDF file into the upload area or click to browse.' },
      { step: 2, text: 'The tool compresses the PDF targeting 100KB output, optimizing images and removing redundant objects.' },
      { step: 3, text: 'Download the compressed file directly to your device. No files are uploaded to any server.' },
    ],
    faqs: [
      { question: 'Will compressing to 100KB reduce image quality?', answer: 'The tool applies progressive JPEG recompression and removes unused PDF objects. For most documents, text remains sharp while images are optimized to fit the target size.' },
      { question: 'What if my PDF is already under 100KB?', answer: 'The tool will report that no compression is needed and return the original file unchanged.' },
      { question: 'Is this safe for confidential documents?', answer: 'Yes. Processing happens entirely in your browser. Your PDF never leaves your device.' },
    ],
  },
  'compress-pdf/200kb': {
    howTo: [
      { step: 1, text: 'Upload your PDF file using drag-and-drop or the file picker.' },
      { step: 2, text: 'The compressor targets 200KB output, balancing image quality and file size reduction.' },
      { step: 3, text: 'Download the optimized PDF instantly. All processing is local and private.' },
    ],
    faqs: [
      { question: 'What compression techniques are used?', answer: 'The tool applies image downsampling, JPEG quality reduction, object stream compression, and removal of embedded fonts and metadata that aren\'t essential for viewing.' },
      { question: 'Can I specify a custom target size?', answer: 'Use the main PDF compressor tool for custom size targets. This page is optimized specifically for the 200KB use case.' },
      { question: 'Does the compressed PDF maintain searchability?', answer: 'Yes. Text layers and OCR data are preserved during compression.' },
    ],
  },
  'compress-pdf/500kb': {
    howTo: [
      { step: 1, text: 'Select your PDF file from your device.' },
      { step: 2, text: 'The tool compresses the document targeting 500KB, preserving high visual quality for text and images.' },
      { step: 3, text: 'Download the result. The entire process runs locally in your browser.' },
    ],
    faqs: [
      { question: 'Is 500KB suitable for email attachments?', answer: 'Yes. Most email providers accept attachments up to 25MB, so a 500KB PDF is well within limits and loads quickly for recipients.' },
      { question: 'Will the compression affect print quality?', answer: 'At 500KB target, the tool uses conservative compression that preserves print-quality resolution (150+ DPI) for most document sizes.' },
      { question: 'Are my files uploaded anywhere?', answer: 'No. All processing is 100% client-side in your browser.' },
    ],
  },
  'compress-pdf/1mb': {
    howTo: [
      { step: 1, text: 'Upload your large PDF file using the drag-and-drop zone.' },
      { step: 2, text: 'The compressor reduces the file to under 1MB while maintaining document integrity and readability.' },
      { step: 3, text: 'Download the compressed PDF. No server uploads, no file size limits.' },
    ],
    faqs: [
      { question: 'How large can the input PDF be?', answer: 'The tool handles PDFs up to your browser\'s available memory. Most modern browsers can process files of several hundred megabytes.' },
      { question: 'What if the PDF contains many high-resolution images?', answer: 'The compressor applies progressive image optimization. Documents with many images see the most dramatic size reduction.' },
      { question: 'Is the output PDF/A compliant?', answer: 'The compression preserves the original PDF structure. If the input was PDF/A compliant, the output retains compliance.' },
    ],
  },
  'date-converter/iso-to-unix-timestamp': {
    howTo: [
      { step: 1, text: 'Enter an ISO 8601 datetime string (e.g. 2026-12-10T14:30:00Z) in the input field.' },
      { step: 2, text: 'The tool parses the date and displays the equivalent Unix timestamp in seconds and milliseconds.' },
      { step: 3, text: 'Copy the timestamp value for use in APIs, databases, or configuration files.' },
    ],
    faqs: [
      { question: 'What is a Unix timestamp?', answer: 'A Unix timestamp counts the number of seconds since January 1, 1970 00:00:00 UTC (the Unix epoch). It\'s the standard representation for dates in programming and APIs.' },
      { question: 'Does the tool handle different timezones?', answer: 'Yes. ISO 8601 strings with timezone offsets (e.g. +02:00) or Z suffix are parsed correctly to their UTC equivalent.' },
      { question: 'Can I convert milliseconds instead of seconds?', answer: 'The tool displays both seconds and milliseconds. Most APIs use seconds; some (like JavaScript Date) use milliseconds.' },
    ],
  },
  'date-converter/unix-timestamp-to-iso': {
    howTo: [
      { step: 1, text: 'Enter a Unix timestamp in seconds or milliseconds.' },
      { step: 2, text: 'The tool converts it to ISO 8601 format (e.g. 2026-12-10T14:30:00.000Z) with a human-readable display.' },
      { step: 3, text: 'Copy the ISO string for use in documentation, APIs, or logs.' },
    ],
    faqs: [
      { question: 'How do I know if my timestamp is in seconds or milliseconds?', answer: 'A 10-digit number is typically seconds; a 13-digit number is milliseconds. The tool auto-detects and handles both.' },
      { question: 'What about negative timestamps?', answer: 'Negative timestamps represent dates before January 1, 1970. The tool handles the full valid range.' },
      { question: 'Is the output in UTC or local time?', answer: 'The ISO output uses UTC (Z suffix) by default. You can see the local time equivalent in the human-readable display.' },
    ],
  },
  'date-converter/unix-timestamp-to-utc': {
    howTo: [
      { step: 1, text: 'Paste or type a Unix epoch timestamp (seconds or milliseconds).' },
      { step: 2, text: 'The converter displays the equivalent UTC date and time in human-readable format with day-of-week.' },
      { step: 3, text: 'Copy the formatted date for reports, logs, or documentation.' },
    ],
    faqs: [
      { question: 'What is the difference between UTC and GMT?', answer: 'For practical purposes, UTC and GMT represent the same time. UTC is the modern standard based on atomic clocks; GMT is a timezone. DevTol outputs UTC.' },
      { question: 'Can I convert a range of timestamps?', answer: 'Use the main Date-Time Converter tool for batch operations. This page focuses on single timestamp conversion.' },
      { question: 'Does this work for very old or future dates?', answer: 'Yes. JavaScript Date supports timestamps from approximately year -271,821 to +275,760.' },
    ],
  },
  'docker-run-to-compose/mongodb': {
    howTo: [
      { step: 1, text: 'Paste your docker run command for MongoDB into the input field.' },
      { step: 2, text: 'The tool parses flags (-p, -v, -e, --name) and generates an equivalent docker-compose.yml with volumes, ports, and environment variables.' },
      { step: 3, text: 'Copy the YAML output and save it as docker-compose.yml in your project directory.' },
    ],
    faqs: [
      { question: 'Does the generated compose file include data persistence?', answer: 'Yes. If your docker run command includes -v volume flags, the compose file preserves them as named or bind mounts.' },
      { question: 'Are environment variables like MONGO_INITDB_ROOT_USERNAME preserved?', answer: 'All -e environment variables from the run command are mapped to the compose environment section.' },
      { question: 'Can I convert multiple containers at once?', answer: 'Use the main Docker Run to Compose converter for multi-container setups. This page specializes in MongoDB single-container conversion.' },
    ],
  },
  'docker-run-to-compose/mysql': {
    howTo: [
      { step: 1, text: 'Paste your docker run command for MySQL (e.g. docker run -p 3306:3306 -e MYSQL_ROOT_PASSWORD=secret mysql:8.0).' },
      { step: 2, text: 'The converter extracts ports, volumes, environment variables, and network settings into a clean docker-compose.yml.' },
      { step: 3, text: 'Copy the YAML and use it with docker compose up to start your MySQL container.' },
    ],
    faqs: [
      { question: 'Does the compose file support MySQL 8.0 specific options?', answer: 'Yes. The tool preserves the image tag from your run command, so mysql:8.0, mysql:5.7, or any other tag is maintained.' },
      { question: 'Are custom command flags (--character-set-server, etc.) preserved?', answer: 'Command arguments after the image name are converted to the compose command or entrypoint field.' },
      { question: 'Is the output compatible with docker compose v2?', answer: 'Yes. The generated YAML follows the Compose Specification compatible with both docker compose v2 and docker-compose v1.' },
    ],
  },
  'docker-run-to-compose/redis': {
    howTo: [
      { step: 1, text: 'Enter your docker run command for Redis (including any -v, -p, or --requirepass flags).' },
      { step: 2, text: 'The tool generates a docker-compose.yml with the correct image, ports, volumes, and command configuration.' },
      { step: 3, text: 'Copy the YAML output for your project\'s docker-compose.yml file.' },
    ],
    faqs: [
      { question: 'Does the compose file include AOF persistence configuration?', answer: 'If your run command includes volume mounts for /data, the compose file maps them. Add command: redis-server --appendonly yes for AOF persistence.' },
      { question: 'How is --requirepass handled?', answer: 'The password flag is converted to the compose command field: command: redis-server --requirepass yourpassword.' },
      { question: 'Can I add healthcheck configuration?', answer: 'The basic conversion preserves run flags. Add healthcheck manually in the compose file for production deployments.' },
    ],
  },
  'docker-run-to-compose/rabbitmq': {
    howTo: [
      { step: 1, text: 'Paste your docker run command for RabbitMQ (including management plugin flags if any).' },
      { step: 2, text: 'The converter maps ports (5672, 15672), volumes, and environment variables to docker-compose.yml format.' },
      { step: 3, text: 'Copy the generated YAML and run docker compose up to start your RabbitMQ instance.' },
    ],
    faqs: [
      { question: 'Does the compose file include the management UI port?', answer: 'If your run command maps port 15672, it\'s preserved in the compose file. Add -p 15672:15672 to your run command to enable the management UI.' },
      { question: 'Are RabbitMQ environment variables like RABBITMQ_DEFAULT_USER preserved?', answer: 'Yes. All -e flags are mapped directly to the compose environment section.' },
      { question: 'Can I enable plugins in the compose file?', answer: 'Add a command field with rabbitmq-server and use RABBITMQ_SERVER_ADDITIONAL_ERL_ARGS environment variable for plugin configuration.' },
    ],
  },
  'docker-run-to-compose/nginx': {
    howTo: [
      { step: 1, text: 'Enter your docker run command for Nginx (including -v for config files and -p for port mappings).' },
      { step: 2, text: 'The tool generates a docker-compose.yml preserving volume mounts for nginx.conf, static files, and SSL certificates.' },
      { step: 3, text: 'Copy the YAML and start with docker compose up.' },
    ],
    faqs: [
      { question: 'Are custom nginx.conf volume mounts preserved?', answer: 'Yes. Bind mounts like -v ./nginx.conf:/etc/nginx/nginx.conf:ro are converted to compose volumes with the same read-only flag.' },
      { question: 'Does the compose file support multiple port mappings?', answer: 'All -p flags from your run command are mapped to the compose ports array.' },
      { question: 'Can I use the compose file with Nginx reverse proxy configurations?', answer: 'Yes. The generated compose file works with any Nginx configuration. Mount your conf.d directory as a volume for site-specific configs.' },
    ],
  },
  'docker-run-to-compose/postgres': {
    howTo: [
      { step: 1, text: 'Paste your docker run command for PostgreSQL (including -e POSTGRES_PASSWORD, -v for data, and -p for ports).' },
      { step: 2, text: 'The converter generates a docker-compose.yml with environment variables, persistent volumes, and port mappings.' },
      { step: 3, text: 'Copy the YAML output for your project.' },
    ],
    faqs: [
      { question: 'Is the PostgreSQL data directory persisted?', answer: 'If your run command includes -v for /var/lib/postgresql/data, the compose file maps it as a named or bind mount for data persistence.' },
      { question: 'Are POSTGRES_DB and POSTGRES_USER variables preserved?', answer: 'All -e environment variables are mapped to the compose environment section, including database name, user, and password.' },
      { question: 'Can I add multiple databases in the compose file?', answer: 'The conversion preserves your run command\'s configuration. For multiple databases, add an init script volume or use the POSTGRES_MULTIPLE_DATABASES pattern.' },
    ],
  },
  'docker-run-to-compose/wordpress': {
    howTo: [
      { step: 1, text: 'Enter your docker run command for WordPress (including linked MySQL container or environment variables).' },
      { step: 2, text: 'The tool generates a docker-compose.yml with WordPress configuration, database connection, and volume mounts.' },
      { step: 3, text: 'Copy the YAML. If you have a separate MySQL container, add it as a service in the same compose file.' },
    ],
    faqs: [
      { question: 'Does the compose file link to a MySQL/MariaDB service?', answer: 'If your run command includes --link or WORDPRESS_DB_HOST, the compose file sets the environment variable. Add a separate mysql service for the full stack.' },
      { question: 'Are WordPress content directories persisted?', answer: 'If you mapped -v for wp-content, the compose file preserves it. This ensures plugins, themes, and uploads survive container restarts.' },
      { question: 'Can I set WordPress debug mode in the compose file?', answer: 'Add WORDPRESS_DEBUG: 1 to the environment section of the generated compose file.' },
    ],
  },
  'images-to-pdf/jpg-to-pdf': {
    howTo: [
      { step: 1, text: 'Upload one or more JPG images using drag-and-drop or the file selector.' },
      { step: 2, text: 'Reorder pages by dragging thumbnails, adjust margins and page orientation if needed.' },
      { step: 3, text: 'Click convert to generate the PDF. Download the result directly — no server uploads.' },
    ],
    faqs: [
      { question: 'How many images can I convert at once?', answer: 'The tool handles dozens of images limited only by your browser\'s available memory. Each image becomes one PDF page.' },
      { question: 'Can I adjust the page size and orientation?', answer: 'Yes. Choose between A4, Letter, or fit-to-image page sizes, and portrait or landscape orientation.' },
      { question: 'Are my images uploaded to a server?', answer: 'No. All JPG-to-PDF conversion runs locally in your browser using client-side PDF generation libraries.' },
    ],
  },
  'images-to-pdf/png-to-pdf': {
    howTo: [
      { step: 1, text: 'Select one or more PNG images from your device.' },
      { step: 2, text: 'Arrange the page order, set margins, and choose page size (A4, Letter, or fit-to-image).' },
      { step: 3, text: 'Generate and download the PDF. PNG transparency is preserved as a white background. All processing is local.' },
    ],
    faqs: [
      { question: 'How are transparent PNGs handled?', answer: 'Transparent areas are rendered with a white background in the PDF, as PDF doesn\'t support transparency in the same way as PNG.' },
      { question: 'Is the image quality preserved?', answer: 'Yes. PNG images are embedded at their original resolution without lossy recompression.' },
      { question: 'Can I mix PNG and JPG images in one PDF?', answer: 'Use the main Images to PDF tool which accepts multiple image formats in a single conversion.' },
    ],
  },
  'merge-pdf/combine-two-pdfs': {
    howTo: [
      { step: 1, text: 'Upload exactly two PDF files using drag-and-drop or the file picker.' },
      { step: 2, text: 'Choose the merge order by selecting which file comes first. Optionally select specific page ranges from each.' },
      { step: 3, text: 'Click merge to combine the PDFs into a single document. Download the result instantly.' },
    ],
    faqs: [
      { question: 'Can I select specific pages from each PDF?', answer: 'Yes. You can choose page ranges (e.g. pages 1-5 from file A and pages 3-8 from file B) before merging.' },
      { question: 'Does merging affect the quality of the original PDFs?', answer: 'No. Pages are combined without re-rendering. All text, images, and vector graphics retain their original quality.' },
      { question: 'Is the merge performed on a server?', answer: 'No. All PDF merging happens locally in your browser. Your documents never leave your device.' },
    ],
  },
  'merge-pdf/merge-scanned-documents': {
    howTo: [
      { step: 1, text: 'Upload your scanned PDF documents, receipts, or invoice images.' },
      { step: 2, text: 'Arrange them in the desired order. The tool preserves scan quality and handles mixed page sizes.' },
      { step: 3, text: 'Merge into a single organized PDF. Download the combined document directly.' },
    ],
    faqs: [
      { question: 'Can I mix scanned images and text-based PDFs?', answer: 'Yes. The tool handles both raster (scanned) and vector (text) PDF pages in the same merge operation.' },
      { question: 'Are OCR text layers preserved?', answer: 'Yes. If your scanned PDFs include an OCR text layer, it is preserved in the merged output.' },
      { question: 'Is there a limit on the number of documents?', answer: 'The tool handles as many documents as your browser memory allows. For typical scanned documents, you can merge dozens at once.' },
    ],
  },
  'pdf-split/extract-pages': {
    howTo: [
      { step: 1, text: 'Upload your PDF file.' },
      { step: 2, text: 'Select the pages you want to extract by entering page numbers or ranges (e.g. 1, 3, 5-10).' },
      { step: 3, text: 'Click extract to create a new PDF with only the selected pages. Download the result.' },
    ],
    faqs: [
      { question: 'Can I extract non-consecutive pages?', answer: 'Yes. Enter individual page numbers separated by commas (e.g. 1, 5, 12, 23) or mix numbers and ranges.' },
      { question: 'Does extraction reduce the quality of extracted pages?', answer: 'No. Pages are extracted without re-rendering. All content, formatting, and embedded fonts are preserved exactly.' },
      { question: 'Is the extraction done locally?', answer: 'Yes. Your PDF is processed entirely in your browser with no server upload.' },
    ],
  },
  'pdf-split/split-by-range': {
    howTo: [
      { step: 1, text: 'Upload your PDF file.' },
      { step: 2, text: 'Define page ranges for splitting (e.g. 1-5, 6-10, 11-15). Each range becomes a separate PDF file.' },
      { step: 3, text: 'Click split to generate the individual PDFs. Download them as a ZIP archive or individually.' },
    ],
    faqs: [
      { question: 'Can I create overlapping ranges?', answer: 'Yes. Ranges can overlap — for example, 1-10 and 5-15 will produce two PDFs with pages 5-10 appearing in both.' },
      { question: 'What happens if a range exceeds the page count?', answer: 'The tool clamps the range to the actual page count and warns you about the adjustment.' },
      { question: 'Are the split files smaller in size?', answer: 'Each output file contains only the pages in its range. Shared resources (fonts, images) may be duplicated across files.' },
    ],
  },
  'pdf-to-image/pdf-to-jpg': {
    howTo: [
      { step: 1, text: 'Upload your PDF file using drag-and-drop or the file picker.' },
      { step: 2, text: 'Choose the output resolution (72, 150, or 300 DPI) and page range to convert.' },
      { step: 3, text: 'Click convert to render each page as a high-quality JPG. Download individual images or all as a ZIP.' },
    ],
    faqs: [
      { question: 'What resolution should I choose?', answer: '72 DPI for web/screen use, 150 DPI for standard printing, 300 DPI for high-quality print output. Higher DPI means larger file sizes.' },
      { question: 'Can I convert specific pages only?', answer: 'Yes. Enter a page range (e.g. 1-5) to convert only those pages.' },
      { question: 'Are my PDF pages uploaded to a server?', answer: 'No. PDF rendering to JPG happens entirely in your browser using client-side canvas rendering.' },
    ],
  },
  'pdf-to-image/pdf-to-png': {
    howTo: [
      { step: 1, text: 'Upload your PDF document.' },
      { step: 2, text: 'Select the output resolution and which pages to convert. PNG preserves lossless quality and transparency.' },
      { step: 3, text: 'Generate the PNG images and download them individually or as a ZIP archive.' },
    ],
    faqs: [
      { question: 'Why choose PNG over JPG?', answer: 'PNG is lossless and preserves sharp text edges, line art, and diagrams without compression artifacts. Ideal for technical documents and screenshots.' },
      { question: 'Does PNG support transparency from the PDF?', answer: 'PDF pages have a white background by default. PNG output preserves the exact rendering including any transparent elements in the PDF.' },
      { question: 'Are the PNG files larger than JPG?', answer: 'Yes. PNG files are typically 2-5x larger than JPG at the same resolution because they use lossless compression.' },
    ],
  },
};

// Generate how-to + FAQ HTML for a subtool page
export function buildSubtoolArticleHtml(pathSlug, lang) {
  const content = SUBTOOL_CONTENT[pathSlug];
  if (!content) return '';
  const isAr = lang === 'ar';

  const howToHeading = isAr ? 'كيفية الاستخدام' : 'How to Use';
  const faqHeading = isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions';

  const stepsHtml = content.howTo.map(s => `
    <li style="margin-bottom: 8px;">
      <strong>${isAr ? 'الخطوة' : 'Step'} ${s.step}:</strong> ${escapeHtml(s.text)}
    </li>
  `).join('');

  const faqsHtml = content.faqs.map(f => `
    <div style="margin-bottom: 16px;">
      <h4 style="font-size: 1rem; font-weight: 700; color: #0f172a; margin: 0 0 4px 0;">${escapeHtml(f.question)}</h4>
      <p style="color: #475569; margin: 0; line-height: 1.6;">${escapeHtml(f.answer)}</p>
    </div>
  `).join('');

  return `
    <div style="margin-top: 24px;">
      <h3 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 12px;">${escapeHtml(howToHeading)}</h3>
      <ol style="color: #334155; padding-left: 20px; line-height: 1.7;">${stepsHtml}</ol>
    </div>
    <div style="margin-top: 32px;">
      <h3 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 16px;">${escapeHtml(faqHeading)}</h3>
      ${faqsHtml}
    </div>
  `;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
