#!/usr/bin/env python3
"""Write an A-draft copy of the vendored EqualTiles reader (experiment only).

Usage: make_adraft_reader.py docs/vendor/equaltiles/index.js OUT.js

The reader maps latitude to z = sin(latitude) and back, in the main thread
and in the worker. Both pairs are replaced by the authalic pair (WGS84).
The reader also projects to Web Mercator straight from z, which assumes
z = sin(geodetic latitude); those two sites turn z into geodetic latitude
first. The vendored file is not changed. The output is not published.
"""
import re, sys

E2 = "0.00669437999014"
# q(s) for authalic latitude, and its value at the pole
Q = ("(s=>{const e=Math.sqrt(%s);return (1-%s)*(s/(1-%s*s*s)-Math.log((1-e*s)/(1+e*s))/(2*e))})" % (E2, E2, E2))
# lat (deg) -> z = sin(authalic latitude)
TO_Z = "(e)=>{const q=%s;return q(Math.sin(Math.max(-90,Math.min(90,e))*Math.PI/180))/q(1)}" % Q
# z -> geodetic latitude (deg): solve q(sin phi) = z*q(1) by bisection
TO_LAT = ("(e)=>{const q=%s,t=Math.max(-1,Math.min(1,e))*q(1);let a=-Math.PI/2,b=Math.PI/2;"
          "for(let i=0;i<55;i++){const m=(a+b)/2;q(Math.sin(m))<t?a=m:b=m}return (a+b)/2*180/Math.PI}" % Q)


def patch(text, pattern, replacement, count):
    text, n = re.subn(pattern, replacement, text)
    if n != count:
        sys.exit(f"expected {count} match(es) of {pattern}, found {n}")
    return text


def main(src, out):
    text = open(src, encoding="utf-8").read()
    text = patch(text, r"Pa = \(e\) => Math\.sin\(Math\.max\(-90, Math\.min\(90, e\)\) \* ka\)", "Pa = " + TO_Z, 1)
    text = patch(text, r"Fa = \(e\) => Math\.asin\(Math\.max\(-1, Math\.min\(1, e\)\)\) \* Aa", "Fa = " + TO_LAT, 1)
    text = patch(text, r"wa=e=>Math\.sin\(Math\.max\(-90,Math\.min\(90,e\)\)\*ya\)", "wa=" + TO_Z.replace('"', "'"), 1)
    text = patch(text, r"Ta=e=>Math\.asin\(Math\.max\(-1,Math\.min\(1,e\)\)\)\*ba", "Ta=" + TO_LAT.replace('"', "'"), 1)
    # Web Mercator y from z: the sine must be of the geodetic latitude.
    text = patch(text, r"Mo\[0\]>ko\?ko:Mo\[0\]<-ko\?-ko:Mo\[0\]",
                 "((v)=>v>ko?ko:v<-ko?-ko:v)(Math.sin(Ta(Mo[0])*ya))", 1)
    text = patch(text, r"Wo\[0\] > Vo \? Vo : Wo\[0\] < -Vo \? -Vo : Wo\[0\]",
                 "((v) => v > Vo ? Vo : v < -Vo ? -Vo : v)(Math.sin(Fa(Wo[0]) * Math.PI / 180))", 1)
    open(out, "w", encoding="utf-8").write(text)


if __name__ == "__main__":
    main(*sys.argv[1:3])
