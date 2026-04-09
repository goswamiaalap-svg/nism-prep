
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  
  if (!query) {
    return NextResponse.json({ error: 'Query is required' }, { status: 400 });
  }

  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    // FALLBACK: Manual Scrape (regex extraction)
    try {
      const response = await fetch(
        `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
        { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' } }
      );
      const html = await response.text();
      
      // Look for the first "v=VIDEO_ID" or "videoId":"VIDEO_ID"
      const match = html.match(/"videoId":"([a-zA-Z0-9_-]{11})"/);
      
      if (match && match[1]) {
        return NextResponse.json({ 
          videoId: match[1], 
          videoUrl: `https://www.youtube.com/watch?v=${match[1]}`,
          source: 'scrape' 
        });
      }
    } catch (e) {
      console.error('YouTube Scrape Fallback Error:', e);
    }
  }

  if (!apiKey) {
    return NextResponse.json({ 
      error: 'API_KEY_MISSING',
      fallbackUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
    });
  }

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=1&q=${encodeURIComponent(query)}&type=video&key=${apiKey}`
    );

    const data = await response.json();

    if (data.items && data.items.length > 0) {
      const videoId = data.items[0].id.videoId;
      return NextResponse.json({ videoId, videoUrl: `https://www.youtube.com/watch?v=${videoId}` });
    }

    return NextResponse.json({ error: 'No video found' }, { status: 404 });
  } catch (error) {
    console.error('YouTube Search Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
