// Clutch shifter force slider. Numbers come from the free body diagram.
{
  const LEVER = 2.75;    // lever ratio (5.5 to 2)
  const CABLE = 0.71;    // cable efficiency
  const SPRING = 41.9;   // N, return spring
  const CRANK = 2;       // bell crank force ratio
  const NEEDED = 83.7;   // N at the fork to slide the clutch
  const PEAK = 267;      // N at the fork, peak design load
  const $ = id => document.getElementById(id), hand = $('hand');
  const draw = () => {
    const F = +hand.value, atLever = F * LEVER, afterCable = atLever * CABLE;
    const afterSpring = Math.max(0, afterCable - SPRING), fork = afterSpring * CRANK;
    const on = fork >= NEEDED, t = on ? 1 : 0;
    const label = F + ' N (' + (F / 4.448).toFixed(1) + ' lbf)';
    $('hand-out').textContent = label;
    hand.setAttribute('aria-valuetext', label);
    hand.style.setProperty('--fill', F / hand.max * 100 + '%');
    [['n1', atLever], ['n2', afterCable], ['n3', afterSpring], ['n4', fork]].forEach(([id, v]) => $(id).textContent = Math.round(v) + ' N');
    $('m-lever').style.transform = `rotate(${28 * t}deg)`;
    $('m-crank').style.transform = `rotate(${16 * t}deg)`;
    $('m-cable').style.transform = `translateX(${-19 * t}px)`;
    $('m-spring').style.transform = `scaleX(${1 + 0.24 * t})`;
    $('m-fork').style.transform = `translateX(${18 * t}px)`;
    $('mech').classList.toggle('on', on);
    const say = afterSpring === 0 ? 'The spring holds the clutch in 2WD.'
      : !on ? 'The fork is pushing, but not hard enough to slide the clutch yet.'
      : fork <= PEAK ? 'The clutch slides into 4WD.' : 'Past the 267 N peak design load.';
    if ($('say').textContent !== say) $('say').textContent = say;
  };
  hand.addEventListener('input', draw);
  draw();
}
