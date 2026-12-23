#!/bin/sh
# encode.sh FRAMES_DIR SOUND BARS wide|tall OUT : the drawn pictures, the sound and the bars that follow the voice
if [ "$4" = tall ]; then X=562; Y=918; else X=982; Y=800; fi
ffmpeg -v error -y -f concat -safe 0 -i "$1/list.txt" -i "$2" -f rawvideo -pix_fmt rgb24 -s 216x64 -r 30 -i "$3" -filter_complex "[0:v]fps=30,scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p[b];[2:v]scale=out_range=tv:out_color_matrix=bt709,format=yuv420p[w];[b][w]overlay=$X:$Y:eof_action=repeat[v]" -map "[v]" -map 1:a -c:a copy -t 78.7 -c:v libx264 -preset fast -tune animation -crf 22 -profile:v high -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -g 90 -movflags +faststart "$5"
