export type YtDlpInfo =
  | YtDlpInfoVideo
  | YtDlpInfoPlaylist
  | YtDlpInfoMultiVideo
  | YtDlpInfoUrl
  | YtDlpInfoUrlTransparent;

export type YtDlpInfoVideo = YtDlpInfoEntry & {
  _type: 'video';
  __x_forwarded_for_ip?: string;
  _version: Version;
};

export type YtDlpInfoPlaylist = {
  _type: 'playlist';
  title: string;
  description?: string;
  playlist_count?: number;
  entries: PlaylistEntry[];
  /**
   * The URL to the video webpage, if given to yt-dlp it should allow to get the same result again.
   * (It will be set by YoutubeDL if it's missing)
   */
  webpage_url?: string;
  extractor?: string;
  extractor_key?: string;
  __x_forwarded_for_ip?: string;
  epoch?: number;
  __files_to_move?: object;
  _version: Version;
};

export type YtDlpInfoMultiVideo = {
  _type: 'multi_video';
  title: string;
  description?: string;
  entries: PlaylistEntry[];
  /**
   * The URL to the video webpage, if given to yt-dlp it should allow to get the same result again.
   * (It will be set by YoutubeDL if it's missing)
   */
  webpage_url?: string;
  extractor?: string;
  extractor_key?: string;
  __x_forwarded_for_ip?: string;
  epoch?: number;
  __files_to_move?: object;
  _version: Version;
};

export type YtDlpInfoUrl = {
  _type: 'url';
  url: string;
};

export type YtDlpInfoUrlTransparent = {
  _type: 'url_transparent';
  url: string;
};

export type PlaylistEntry = YtDlpInfoEntry & {
  /**
   * Final video URL.
   */
  url: string;
  playlist_id: string;
  playlist_webpage_url: string;
  playlist_count?: number;
  playlist?: string | null;
  playlist_title?: string | null;
  playlist_uploader?: string | null;
  playlist_uploader_id?: string | null;
  playlist_channel?: string | null;
  playlist_channel_id?: string | null;
  playlist_index?: number | null;
  playlist_autonumber?: number;
  n_entries?: number | null;
  __last_playlist_index?: number | null;
};

export type YtDlpInfoEntry = YtDlpInfoEntryFormats | YtDlpInfoEntryUrl;
type YtDlpInfoEntryUrl = {
  /**
   * Final video URL.
   */
  url: string;
} & YtDlpInfoEntryBase;
type YtDlpInfoEntryFormats = {
  /**
   * A list of dictionaries for each format available, ordered from worst to best quality.
   */
  formats: Format[];
} & YtDlpInfoEntryBase;
type YtDlpInfoEntryBase = {
  id: string;
  title: string;
  /**
   * A secondary title of the video.
   */
  alt_title?: string;
  /**
   * Video filename extension.
   */
  ext: string;
  /**
   * The video format, defaults to ext (used for --get-format)
   */
  format: string;
  /**
   * SWF Player URL (used for rtmpdump).
   */
  player_url: string;
  extractor?: string;
  extractor_key?: string;
  /**
   * An alternative identifier for the video, not necessarily unique, but available before title.
   * Typically, id is something like:
   * "4234987", title "Dancing naked mole rats", and display_id "dancing-naked-mole-rats"
   */
  display_id?: string;
  /**
   * True if a direct video file was given (must only be set by GenericIE)
   */
  direct?: boolean;
  /**
   * A list of dictionaries, with the following entries:
   */
  thumbnails: Thumbnail[];
  /**
   * Full URL to a video thumbnail image.
   */
  thumbnail?: string;
  /**
   * Full video description.
   */
  description?: string;
  /**
   * Full name of the video uploader.
   */
  uploader?: string;
  /**
   * License name the video is licensed under.
   */
  license?: string;
  /**
   * List of creators of the video.
   */
  creators?: string[];
  /**
   * UNIX timestamp of the moment the video was uploaded
   */
  timestamp?: number;
  /**
   * Video upload date in UTC (YYYYMMDD).
   * If not explicitly set, calculated from timestamp
   */
  upload_date?: string;
  /**
   * UNIX timestamp of the moment the video was released.
   * If it is not clear whether to use timestamp or this, use the former
   */
  release_timestamp?: number;
  /**
   * The date (YYYYMMDD) when the video was released in UTC.
   * If not explicitly set, calculated from release_timestamp
   */
  release_date?: string;
  /**
   * Year (YYYY) as integer when the video or album was released.
   * To be used if no exact release date is known.
   * If not explicitly set, calculated from release_date.
   */
  release_year?: number;
  /**
   * UNIX timestamp of the moment the video was last modified.
   */
  modified_timestamp?: number;
  /**
   * The date (YYYYMMDD) when the video was last modified in UTC.
   * If not explicitly set, calculated from modified_timestamp
   */
  modified_date?: string;
  /**
   * Nickname or id of the video uploader.
   */
  uploader_id?: string;
  /**
   * Full URL to a personal webpage of the video uploader.
   */
  uploader_url?: string;
  /**
   * Full name of the channel the video is uploaded on.
   * Note that channel fields may or may not repeat uploader fields.
   * This depends on a particular extractor.
   */
  channel?: string;
  /**
   * Id of the channel.
   */
  channel_id?: string;
  /**
   * Full URL to a channel webpage.
   */
  channel_url?: string;
  /**
   * Number of followers of the channel.
   */
  channel_follower_count?: number;
  /**
   * Whether the channel is verified on the platform.
   */
  channel_is_verified?: boolean;
  /**
   * Physical location where the video was filmed.
   */
  location?: string;
  /**
   * The available subtitles as a dictionary in the format {tag: subformats}.
   * "tag" is usually a language code, and "subformats" is a list sorted from lower to higher preference
   */
  subtitles?: { [tag in string]?: Subformat[] };
  /**
   * Like 'subtitles'; contains automatically generated captions instead of normal subtitles
   */
  automatic_captions?: { [tag in string]?: Subformat[] };

  /**
   * Length of the video in seconds, as an integer or float.
   */
  duration?: number;
  /**
   * How many users have watched the video on the platform.
   */
  view_count?: number;
  /**
   * How many users are currently watching the video on the platform.
   */
  concurrent_view_count?: number;
  /**
   * Number of positive ratings of the video
   */
  like_count?: number;
  /**
   * Number of negative ratings of the video
   */
  dislike_count?: number;
  /**
   * Number of reposts of the video
   */
  repost_count?: number;
  /**
   * Average rating given by users, the scale used depends on the webpage
   */
  average_rating?: number;
  /**
   * Number of comments on the video
   */
  comment_count?: number;
  /**
   * A list of comments, each with one or more of the following properties
   */
  comments?: Comment[];
  /**
   * Age restriction for the video, as an integer (years)
   */
  age_limit?: number;
  /**
   * The URL to the video webpage, if given to yt-dlp it should allow to get the same result again.
   * (It will be set by YoutubeDL if it's missing)
   */
  webpage_url?: string;
  original_url?: string;
  webpage_url_basename?: string;
  webpage_url_domain?: string;
  /**
   * A list of categories that the video falls in
   * @example ["Sports", "Berlin"]
   */
  categories?: string[];
  /**
   * A list of tags assigned to the video
   * @example ["sweden", "pop music"]
   */
  tags?: string[];
  /**
   * A list of the video cast
   */
  cast?: string[];
  /**
   * Whether this video is a live stream that goes on instead of a fixed-length video.
   */
  is_live?: boolean;
  /**
   * Whether this video was originally a live stream.
   */
  was_live?: boolean;
  /**
   * One of:
   * - None (=unknown)
   * - 'is_live'
   * - 'is_upcoming'
   * - 'was_live'
   * - 'not_live'
   * - 'post_live' (was live, but VOD is not yet processed)
   *
   * If absent, automatically set from is_live, was_live
   */
  live_status?:
    | 'is_live'
    | 'is_upcoming'
    | 'was_live'
    | 'not_live'
    | 'post_live'
    | null;
  /**
   * Time in seconds where the reproduction should start, as specified in the URL.
   */
  start_time?: number;
  /**
   * Time in seconds where the reproduction should end, as specified in the URL.
   */
  end_time?: number;
  /**
   * A list of dictionaries, with the following entries:
   */
  chapters?: {
    /**
     * The start time of the chapter in seconds
     */
    start_time: number;
    /**
     * The end time of the chapter in seconds
     * (optional: core code can determine this value from the next chapter's start_time or the video's duration)
     */
    end_time?: number;
    /**
     * The title of the chapter
     */
    title?: string;
  }[];
  /**
   * A list of dictionaries, with the following entries:
   */
  heatmap?: {
    /**
     * The start time of the data point in seconds
     */
    start_time: number;
    /**
     * The end time of the data point in seconds
     */
    end_time: number;
    /**
     * The normalized value of the data point (float between 0 and 1)
     */
    value: number;
  }[];
  /**
   * Whether this video is allowed to play in embedded players on other sites. Can be True (=always allowed),
   * False (=never allowed), None (=unknown), or a string specifying the criteria for embedability; e.g. 'whitelist'
   */
  playable_in_embed?: boolean | null | string;
  /**
   * Under what condition the video is available.
   * One of:
   * - 'private'
   * - 'premium_only'
   * - 'subscriber_only'
   * - 'needs_auth'
   * - 'unlisted'
   * - 'public'
   * Use 'InfoExtractor._availability' to set it
   */
  availability?:
    | 'private'
    | 'premium_only'
    | 'subscriber_only'
    | 'needs_auth'
    | 'unlisted'
    | 'public';
  /**
   * The type of media as classified by the site,
   * e.g. "episode", "clip", "trailer"
   */
  media_type?: string;
  /**
   * A list of old archive ids needed for backward compatibility.
   * Use yt_dlp.utils.make_archive_id to generate ids
   */
  _old_archive_ids?: string[];
  /**
   * A list of fields to use for sorting formats
   */
  _format_sort_fields?: string[];
  /**
   * A function to be called just before the metadata is written to either disk, logger or console.
   * The function must return a dict which will be added to the info_dict.
   * This is useful for additional information that is time-consuming to extract.
   * Note that the fields thus extracted will not be available to output template and match_filter.
   * So, only "comments" and "comment_count" are currently allowed to be extracted via this method.
   */
  __post_extractor?: () => { [key in string]: unknown };

  // The following fields should only be used when the video belongs to some logical chapter or section:

  /**
   * Name or title of the chapter the video belongs to.
   */
  chapter?: string;
  /**
   * Number of the chapter the video belongs to, as an integer.
   */
  chapter_number?: number;
  /**
   * Id of the chapter the video belongs to, as a unicode string.
   */
  chapter_id?: string;

  // The following fields should only be used when the video is an episode of some series, programme or podcast:

  /**
   * Title of the series or programme the video episode belongs to.
   */
  series?: string;
  /**
   * Id of the series or programme the video episode belongs to, as a unicode string.
   */
  series_id?: string;
  /**
   * Title of the season the video episode belongs to.
   */
  season?: string;
  /**
   * Number of the season the video episode belongs to, as an integer.
   */
  season_number?: number;
  /**
   * Id of the season the video episode belongs to, as a unicode string.
   */
  season_id?: string;
  /**
   * Title of the video episode. Unlike mandatory video title field,
   * this field should denote the exact title of the video episode without any kind of decoration.
   */
  episode?: string;
  /**
   * Number of the video episode within a season, as an integer.
   */
  episode_number?: number;
  /**
   * Id of the video episode, as a unicode string.
   */
  episode_id?: string;

  // The following fields should only be used when the media is a track or a part of a music album:

  /**
   * Title of the track.
   */
  track?: string;
  /**
   * Number of the track within an album or a disc, as an integer.
   */
  track_number?: number;
  /**
   * Id of the track (useful in case of custom indexing, e.g. 6.iii), as a unicode string.
   */
  track_id?: string;
  /**
   * List of artists of the track.
   */
  artists?: string[];
  /**
   * List of composers of the piece.
   */
  composers?: string[];
  /**
   * List of genres of the track.
   */
  genres?: string[];
  /**
   * Title of the album the track belongs to.
   */
  album?: string;
  /**
   * Type of the album (e.g. "Demo", "Full-length", "Split", "Compilation", etc).
   */
  album_type?: string;
  /**
   * List of all artists appeared on the album.
   * E.g. ["Ash Borer", "Fell Voices"] or ["Various Artists"].
   * Useful for splits and compilations.
   */
  album_artists?: string[];
  /**
   * Number of the disc or other physical medium the track belongs to, as an integer.
   */
  disc_number?: number;

  // The following fields should only be set for clips that should be cut from the original video:

  /**
   * Start time of the section in seconds
   */
  section_start?: number;
  /**
   * End time of the section in seconds
   */
  section_end?: number;

  // The following fields should only be set for storyboards:

  /**
   *  Number of rows in each storyboard fragment, as an integer
   */
  rows?: number;
  /**
   * Number of columns in each storyboard fragment, as an integer
   */
  columns?: number;

  // The following fields are deprecated and should not be set by new code:

  /**
   * Composer(s) of the piece, comma-separated.
   * @deprecated Use "{@link YtDlpInfoEntry.composers}" instead.
   */
  composer?: string;
  /**
   * Artist(s) of the track, comma-separated.
   * @deprecated Use "{@link YtDlpInfoEntry.artists}" instead.
   */
  artist?: string;
  /**
   * Genre(s) of the track, comma-separated.
   * @deprecated Use "{@link YtDlpInfoEntry.genres}" instead.
   */
  genre?: string;
  /**
   * All artists appeared on the album, comma-separated.
   * @deprecated Use "{@link YtDlpInfoEntry.album_artists}" instead.
   */
  album_artist?: string;
  /**
   * The creator of the video.
   * @deprecated Use "{@link YtDlpInfoEntry.creators}" instead.
   */
  creator?: string;
};

export type Subformat = SubformatUrl | SubformatData;
type SubformatBase = {
  ext: string;
  /**
   * Name or description of the subtitles
   */
  name?: string;
  /**
   * A dictionary of additional HTTP headers to add to the request.
   */
  http_headers?: { [key in string]?: string };
  /**
   * Impersonate target(s); same as the "formats" field "ext" will be calculated from URL if missing
   */
  impersonate?: Impersonate;
};
type SubformatUrl = SubformatBase & {
  /**
   * A URL pointing to the subtitles file
   */
  url: string;
};
type SubformatData = SubformatBase & {
  /**
   * The subtitles file contents
   */
  data: string;
};

export type Comment = CommentText | CommentHtml;
type CommentBase = {
  /**
   * Comment ID
   */
  id?: string;
  /**
   * human-readable name of the comment author
   */
  author?: string;
  /**
   * user ID of the comment author
   */
  author_id?: string;
  /**
   * The thumbnail of the comment author
   */
  author_thumbnail?: string;
  /**
   * The url to the comment author's page
   */
  author_url?: string;
  /**
   * Whether the author is verified on the platform
   */
  author_is_verified?: boolean;
  /**
   * Whether the comment is made by  the video uploader
   */
  author_is_uploader?: boolean;
  /**
   * UNIX timestamp of comment
   */
  timestamp?: number;
  /**
   * ID of the comment this one is replying to.
   * Set to "root" to indicate that this is a comment to the original video.
   */
  parent?: string;
  /**
   * Number of positive ratings of the comment
   */
  like_count?: number;
  /**
   * Number of negative ratings of the comment
   */
  dislike_count?: number;
  /**
   * Whether the comment is marked as favorite by the video uploader
   */
  is_favorited?: boolean;
  /**
   * Whether the comment is pinned to the top of the comments
   */
  is_pinned?: boolean;
};
type CommentText = CommentBase & {
  /**
   * Plain text of the comment
   */
  text?: string;
};
type CommentHtml = CommentBase & {
  /**
   * Comment as HTML
   */
  html?: string;
};

export type Format = {
  /**
   * The mandatory URL representing the media:
   * - for plain file media - HTTP URL of this file,
   * - for RTMP - RTMP URL,
   * - for HLS - URL of the M3U8 media playlist,
   * - for HDS - URL of the F4M manifest,
   * - for DASH
   *   - HTTP URL to plain file media (in case of
   *     unfragmented media)
   *   - URL of the MPD manifest or base URL
   *     representing the media if MPD manifest
   *     is parsed from a string (in case of
   *     fragmented media)
   * - for MSS - URL of the ISM manifest.
   */
  url: string;
  /**
   * @example 'Englisch - UT Englisch [OmU-ANG]'
   */
  format_index: null;
  /**
   * Data to send in POST request to the URL
   */
  request_data?: string;
  /**
   * The URL of the manifest file in case of
   * fragmented media:
   *   - for HLS - URL of the M3U8 master playlist,
   *   - for HDS - URL of the F4M manifest,
   *   - for DASH - URL of the MPD manifest,
   *   - for MSS - URL of the ISM manifest.
   */
  manifest_url: string;
  /**
   * (For internal use only)
   * The index of the stream in the manifest file
   */
  manifest_stream_number?: number;
  /**
   * Will be calculated from URL if missing
   */
  ext: string;
  /**
   * Will be calculated from URL if missing
   * @deprecated Use "{@link Format.ext}" instead.
   */
  extension: string;
  /**
   * A human-readable description of the format
   * ("mp4 container with h264/opus").
   * Calculated from the format_id, width, height.
   * and format_note fields if missing.
   */
  format: string;
  /**
   * A short description of the format
   * ("mp4_h264_opus" or "19").
   * Technically optional, but strongly recommended.
   */
  format_id: string;
  /**
   * Additional info about the format
   * ("3D" or "DASH video")
   */
  format_note: string;
  /**
   * Width of the video, if known
   */
  width?: number;
  /**
   * Height of the video, if known
   */
  height?: number;
  /**
   * Aspect ratio of the video, if known
   * Automatically calculated from width and height
   */
  aspect_ratio: number | null;
  /**
   * resolution Textual description of width and height
   * Automatically calculated from width and height
   * @example '1920x1080'
   */
  res: string;
  /**
   * resolution Textual description of width and height
   * Automatically calculated from width and height
   * @example '1920x1080'
   * @deprecated Use "{@link Format.res}" instead.
   */
  dimension: string;
  /**
   * resolution Textual description of width and height
   * Automatically calculated from width and height
   * @example '1920x1080'
   * @deprecated Use "{@link Format.res}" instead.
   */
  resolution: string;
  /**
   * The dynamic range of the video. One of:
   * "SDR" (None), "HDR10", "HDR10+", "HDR12", "HLG", "DV"
   */
  dynamic_range?: 'SDR' | 'HDR10' | 'HDR10+' | 'HDR12' | 'HLG' | 'DV';
  /**
   * Average bitrate of audio and video in kbps (1000 bits/sec)
   */
  tbr: number | null;
  /**
   * Average bitrate of audio and video in kbps (1000 bits/sec)
   * @deprecated Use "{@link Format.tbr}" instead.
   */
  total_bitrate: number | null;
  /**
   * Average audio bitrate in kbps (1000 bits/sec)
   */
  abr: number | null;
  /**
   * Average audio bitrate in kbps (1000 bits/sec)
   * @deprecated Use "{@link Format.abr}" instead.
   */
  audio_bitrate: number | null;
  /**
   * Name of the audio codec in use
   */
  acodec?: string;
  /**
   * Name of the audio codec in use
   * @deprecated Use "{@link Format.acodec}" instead.
   */
  audio_codec?: string;
  /**
   * Audio sampling rate in Hertz
   */
  asr?: number | null;
  /**
   * Audio sampling rate in Hertz
   * @deprecated Use "{@link Format.asr}" instead.
   */
  samplerate?: number | null;
  /**
   * Number of audio channels
   */
  audio_channels?: number | null;
  /**
   * Average video bitrate in kbps (1000 bits/sec)
   */
  vbr: number;
  /**
   * Average video bitrate in kbps (1000 bits/sec)
   * @deprecated Use "{@link Format.vbr}" instead.
   */
  video_bitrate: number;
  /**
   * Frame rate
   */
  fps?: number;
  /**
   * Frame rate
   * @deprecated Use "{@link Format.fps}" instead.
   */
  framerate?: number;
  /**
   * Name of the video codec in use
   */
  vcodec: string;
  /**
   * Name of the video codec in use
   * @deprecated Use "{@link Format.vcodec}" instead.
   */
  video_codec: string;
  /**
   * Name of the container format
   */
  container?: string;
  /**
   * The number of bytes, if known in advance
   */
  filesize?: number | null;
  /**
   * An estimate for the number of bytes
   */
  filesize_approx?: number | null;
  /**
   * SWF Player URL (used for rtmpdump).
   */
  player_url?: string;
  /**
   * The protocol that will be used for the actual download, lower-case. One of "http", "https" or
   * one of the protocols defined in downloader.PROTOCOL_MAP
   * @example 'm3u8_native'
   */
  protocol: string;
  /**
   * @alias {@link Format.protocol}
   */
  proto: string;
  /**
   * Base URL for fragments. Each fragment's path
   * value (if present) will be relative to
   * this URL.
   */
  fragment_base_url?: string;
  /**
   * A list of fragments of a fragmented media.
   * Each fragment entry must contain either an url or a path.
   * If an url is present it should be considered by a client.
   * Otherwise both path and fragment_base_url must be present.
   * Here is the list of all potential fields:
   */
  fragments?: {
    /**
     * fragment's URL
     */
    url: string;
    /**
     * fragment's path relative to fragment_base_url
     */
    path: string;
    /**
     * (optional, int or float)
     */
    duration?: number;
    /**
     * (optional, int)
     */
    filesize?: number;
  }[];
  /**
   * The M3U8 media playlist data as a string.
   * Only use if the data must be modified during extraction and
   * the native HLS downloader should bypass requesting the URL.
   * Does not apply if ffmpeg is used as external downloader
   */
  hls_media_playlist_data?: string;
  /**
   * Is a live format that can be downloaded from the start.
   */
  is_from_start?: boolean;
  /**
   * Order number of this format. If this field is
   * present and not None, the formats get sorted
   * by this field, regardless of all other values.
   * -1 for default (order by other properties),
   * -2 or smaller for less than default.
   * < -1000 to hide the format (if there is
   * another one which is strictly better)
   */
  preference?: string | null;
  /**
   * Language code, e.g. "de" or "en-US".
   */
  language?: string;
  /**
   * Is this in the language mentioned in
   * the URL?
   * 10 if it's what the URL is about,
   * -1 for default (don't know),
   * -10 otherwise, other values reserved for now.
   */
  language_preference: number;
  /**
   * @alias {@link Format.language_preference}
   */
  lang: number;
  /**
   * Order number of the video quality of this
   * format, irrespective of the file format.
   * -1 for default (order by other properties),
   * -2 or smaller for less than default.
   */
  quality: null;
  /**
   * Order number for this video source
   * (quality takes higher priority)
   * -1 for default (order by other properties),
   * -2 or smaller for less than default.
   */
  source_preference?: number | null;
  /**
   * Order number for this video source
   * (quality takes higher priority)
   * -1 for default (order by other properties),
   * -2 or smaller for less than default.
   * @alias {@link Format.source_preference}
   */
  source?: number | null;
  /**
   * A dictionary of additional HTTP headers to add to the request.
   */
  http_headers: { [key in string]?: string };
  /**
   * If given and not 1, indicates that the
   * video's pixels are not square.
   * width : height ratio as float.
   */
  stretched_ratio?: number;
  /**
   * The server does not support resuming the
   * (HTTP or RTMP) download. Boolean.
   */
  no_resume?: boolean;
  /**
   * True if the format has DRM and cannot be downloaded.
   * 'maybe' if the format may have DRM and has to be tested before download.
   */
  has_drm?: boolean;
  /**
   * A query string to append to each fragment's URL, or to update each existing query string with.
   * If it is an HLS stream with an AES-128 decryption key, the query parameters will be passed to the key URI as well,
   * unless there is an `extra_param_to_key_url` given, or unless an external key URI is provided via `hls_aes`.
   *
   * Only applied by the native HLS/DASH downloaders.
   */
  extra_param_to_segment_url?: string;
  /**
   * A query string to append to the URL of the format's HLS AES-128 decryption key.
   * Only applied by the native HLS downloader.
   */
  extra_param_to_key_url?: string;
  /**
   * A dictionary of HLS AES-128 decryption information
   * used by the native HLS downloader to override the values in the media playlist when
   * an '#EXT-X-KEY' tag is present in the playlist:
   */
  hls_aes?: {
    /**
     * The URI from which the key will be downloaded
     */
    uri?: string;
    /**
     * The key (as hex) used to decrypt fragments.
     * If `key` is given, any key URI will be ignored
     */
    key?: string;
    /**
     * The IV (as hex) used to decrypt fragments
     */
    iv?: string;
  };
  /**
   * Impersonate target(s). Can be any of the following entities:
   * - an instance of yt_dlp.networking.impersonate.ImpersonateTarget
   * - a string in the format of CLIENT[:OS]
   * - a list or a tuple of CLIENT[:OS] strings or ImpersonateTarget instances
   * - a boolean value; True means any impersonate target is sufficient
   */
  impersonate?: Impersonate;
  /**
   *  Unix timestamp of when a format will be available to download
   */
  available_at?: number;
  /**
   * A dictionary of downloader options
   * (For internal use only)
   */
  downloader_options?: {
    /**
     * Chunk size for HTTP downloads
     */
    http_chunk_size?: number;
    /**
     * Extra arguments for ffmpeg downloader (input)
     */
    ffmpeg_args?: string[];
    /**
     * Extra arguments for ffmpeg downloader (output)
     */
    ffmpeg_args_out?: string[];
    /**
     * (NiconicoLiveFD only) WebSocketResponse
     */
    ws?: object;
    /**
     * (NiconicoLiveFD only) Websockets URL
     */
    ws_url?: string;
    /**
     * (NiconicoLiveFD only) Max stream quality string
     */
    max_quality?: string;
  };
  // * is_dash_periods  Whether the format is a result of merging multiple DASH periods.
  is_dash_periods?: boolean;
  /**
   * @note RTMP formats only
   */
  page_url?: string;
  /**
   * @note RTMP formats only
   */
  app?: string;
  /**
   * @note RTMP formats only
   */
  play_path?: string;
  /**
   * @note RTMP formats only
   */
  tc_url?: string;
  /**
   * @note RTMP formats only
   */
  flash_version?: string;
  /**
   * @note RTMP formats only
   */
  rtmp_live?: string;
  /**
   * @note RTMP formats only
   */
  rtmp_conn?: string;
  /**
   * @note RTMP formats only
   */
  rtmp_protocol?: string;
  /**
   * @note RTMP formats only
   */
  rtmp_real_time?: string;

  aext?: 'm4a' | 'aac' | 'mp3' | 'ogg' | 'opus' | 'weba' | 'webm';
  vext?: 'mp4' | 'mov' | 'webm' | 'flv';
  /**
   * @deprecated Use "{@link Format.aext}" instead.
   */
  audio_ext?: 'm4a' | 'aac' | 'mp3' | 'ogg' | 'opus' | 'weba' | 'webm';
  /**
   * @deprecated Use "{@link Format.vext}" instead.
   */
  video_ext?: 'mp4' | 'mov' | 'webm' | 'flv';
};

/**
 * Impersonate target(s). Can be any of the following entities:
 * - an instance of yt_dlp.networking.impersonate.ImpersonateTarget
 * - a string in the format of CLIENT[:OS]
 * - a list or a tuple of CLIENT[:OS] strings or ImpersonateTarget instances
 * - a boolean value; True means any impersonate target is sufficient
 */
export type Impersonate =
  | boolean
  | ImpersonateStr
  | ImpersonateStr[]
  | {
      client: ImpersonateClientBase | null;
      version: string | null;
      os: ImpersonateOsBase | null;
      os_version: string | null;
    };

type ImpersonateStr =
  | ImpersonateClient
  | `${ImpersonateClient}:${ImpersonateOs}`;
type ImpersonateClient =
  | ImpersonateClientBase
  | `${ImpersonateClientBase}-${string}`;
type ImpersonateClientBase = 'chrome' | 'edge' | 'firefox' | 'safari' | 'tor';
type ImpersonateOs = ImpersonateOsBase | `${ImpersonateOsBase}-${string}`;
type ImpersonateOsBase = 'windows' | 'linux' | 'macos' | 'android' | 'ios';

export type Thumbnail = {
  /**
   * Thumbnail URL
   */
  url: string;
  /**
   * Thumbnail format ID
   */
  id?: string;
  /**
   * actual image extension if not given in URL
   */
  ext?: string;
  /**
   * quality of the image
   */
  preference?: number;
  width?: number;
  height?: number;
  /**
   * "{width}x{height}",
   * @deprecated
   */
  resolution?: string;
  filesize?: number;
  /**
   * HTTP headers for the request
   */
  http_headers?: { [key in string]: string };
};

export type Version = {
  version: string;
  current_git_head: null;
  release_git_head: string;
  repository: string;
};
