const ProfilePortrait = () => {
  return (
    <main className="flex h-full w-full flex-3 flex-col items-center justify-evenly gap-3">
      <figure className="w-[70%] sm:w-[60%] max-w-80 md:w-[90%] md:max-w-60 lg:w-[90%] lg:max-w-100 shrink-0 overflow-hidden rounded-full">
        <img src="/image.png" alt="" />
      </figure>
    </main>
  );
};

export default ProfilePortrait;
