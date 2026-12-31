for a in ${@:-0inf 0arc 0cav 0eli 1inf 1arc 1cav 1eli 2inf 2arc 2cav 2eli}; do python3 asker.py $a 2>&1 | tail -3 & done; wait
