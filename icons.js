const glyphs={
 map:'<path fill="#ffdd81" d="M3 12 16 6 30 11 44 5V37L30 43 16 38 3 44Z"/><path fill="#9cd864" d="M6 15 15 11 15 22 6 29ZM32 27 41 22 41 35 32 38Z" stroke="none"/><path d="M16 8V36M30 13V40" opacity=".22"/><path stroke-dasharray="3 5" d="M10 34Q18 20 28 31" fill="none"/><path fill="#ff6252" d="M26 26Q8 6 26 4Q44 6 26 26Z"/><circle cx="26" cy="12" r="3" fill="white" stroke="none"/>',
 book:'<path fill="#a370f3" d="M10 5H38Q41 5 41 9V41H11Q5 41 5 35V11Q5 5 10 5Z"/><path fill="#fff5ce" d="M12 33H41V42H12Q3 38 12 33Z"/><path fill="#ff7361" d="M27 36H35V46L31 43 27 46Z"/><path stroke="#f0d4ff" d="M12 10V27"/><path fill="#ffdc40" d="M26 9 29 15 36 16 31 21 32 28 26 25 20 28 21 21 16 16 23 15Z"/>',
 shop:'<path fill="#d37a36" d="M6 17H42V42H6Z"/><path fill="#fff0b5" d="M11 22H24V34H11Z"/><path fill="#79412f" d="M29 22H38V42H29Z"/><path fill="#ff6048" d="M3 16 10 5H38L45 16Q45 24 36 19Q30 24 24 19Q18 24 12 19Q3 24 3 16Z"/><path fill="#fff6d0" stroke-width="1.6" d="M16 5H21L20 17Q17 23 12 18ZM27 5H32L36 18Q31 23 28 17Z"/>',
 coin:'<circle cx="24" cy="25" r="21" fill="#ed9223"/><circle cx="24" cy="22" r="20" fill="#ffde32"/><circle cx="24" cy="22" r="14.8" fill="#ffb516" stroke="#d37a0c"/><path fill="#fff899" stroke="none" d="M24 9 28 17 37 19 30 25 32 34 24 30 16 34 18 25 11 19 20 17Z"/>',
 heart:'<path fill="#ff4a66" d="M24 43Q-6 23 6 10Q15 2 24 13Q33 2 42 10Q54 23 24 43Z"/><path d="M10 19Q10 13 16 13" stroke="#ffedee" fill="none"/>',
 grade:'<path fill="#73c7ff" d="M10 20V33Q24 43 38 33V20Z"/><path fill="#2a89da" d="M2 17 24 6 46 17 24 28Z"/><path stroke="#f49324" d="M24 17 42 22V35"/><circle cx="42" cy="36" r="3" fill="#ffd348"/>',
 sound:'<path d="M6 17H14L25 7V41L14 31H6Z" fill="currentColor" stroke="currentColor"/><path d="M32 16Q39 24 32 32M38 9Q51 24 38 39" stroke="currentColor" fill="none" stroke-width="4"/>',
 silent:'<path d="M5 17H13L24 7V41L13 31H5Z" fill="currentColor" stroke="none"/><path stroke="currentColor" stroke-width="5" d="M31 18 43 30M43 18 31 30"/>',
 gear:'<g stroke="currentColor" fill="none" stroke-width="6"><circle cx="24" cy="24" r="13"/><path d="M24 5V10M24 38V43M5 24H10M38 24H43M10 10 14 14M34 34 38 38M10 38 14 34M34 14 38 10"/></g><circle fill="currentColor" stroke="none" cx="24" cy="24" r="5"/>',
 star:'<path fill="#ffcd22" stroke="#95460f" d="M24 3 31 16 46 19 35 30 37 45 24 38 11 45 13 30 2 19 17 16Z"/><path d="M9 21 19 19 24 10" stroke="#fff693" fill="none"/>',
 down:'<path d="M11 18 24 31 37 18" stroke="currentColor" stroke-width="6" fill="none"/>',
 lock:'<path d="M13 24V15A11 11 0 0 1 35 15V24" fill="none" stroke="#607387" stroke-width="6"/><rect fill="#ffca58" x="7" y="19" width="34" height="24" rx="6"/><path d="M24 29V35" stroke-width="5"/>'
};
function icon(id){return '<svg class="icon '+id+'" viewBox="0 0 48 48" aria-hidden="true" stroke="#422f39" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">'+glyphs[id]+'</svg>'}
