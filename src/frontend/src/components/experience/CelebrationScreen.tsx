export default function CelebrationScreen() {
  return (
    <div className="w-full max-w-3xl mx-auto text-center animate-fade-in">
      <div className="mb-8 flex justify-center">
        <img
          src="/assets/generated/teddy-celebration.dim_700x700.gif"
          alt="Teddy bear couple celebrating"
          className="w-80 h-80 object-contain rounded-3xl shadow-cute animate-bounce-slow"
        />
      </div>

      <h1 className="text-4xl md:text-6xl font-bold text-romantic-celebration mb-8 leading-tight animate-pulse-slow">
        YAYYYYY THAT'S RIGHT MY BOIIII MWAAAHH COME GIMME A HUG NOW CUTAAYYY {'<3'}
      </h1>

      <div className="mt-12 text-2xl text-romantic-primary animate-float">
        💕✨🎉💖🥰✨💕
      </div>
    </div>
  );
}
